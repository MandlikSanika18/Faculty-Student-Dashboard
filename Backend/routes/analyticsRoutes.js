// routes/analytics.js
const express = require('express');
const router = express.Router();
const Analytics = require('../models/Analytics');
const Application = require('../models/Application');
const Opportunity = require('../models/Opportunity');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get analytics for faculty
router.get('/', auth, async (req, res) => {
  try {
    const facultyId = req.user.id;
    const { range = 'month' } = req.query;
    
    // Calculate date range
    let startDate = new Date();
    switch (range) {
      case 'week':
        startDate.setDate(startDate.getDate() - 7);
        break;
      case 'month':
        startDate.setMonth(startDate.getMonth() - 1);
        break;
      case 'quarter':
        startDate.setMonth(startDate.getMonth() - 3);
        break;
      case 'year':
        startDate.setFullYear(startDate.getFullYear() - 1);
        break;
      default:
        startDate.setMonth(startDate.getMonth() - 1);
    }

    // Get faculty's opportunities
    const opportunities = await Opportunity.find({ faculty: facultyId });
    const opportunityIds = opportunities.map(opp => opp._id);

    // Get applications for these opportunities within date range
    const applications = await Application.find({
      opportunity: { $in: opportunityIds },
      submittedAt: { $gte: startDate }
    }).populate('student', 'name email skills');

    // Calculate analytics
    const applicationCount = applications.length;
    
    // Extract skill trends
    const skillTrends = [];
    applications.forEach(app => {
      if (app.student && app.student.skills) {
        skillTrends.push(...app.student.skills);
      }
    });

    // Find top students (based on application status and skills)
    const studentScores = {};
    applications.forEach(app => {
      if (app.student) {
        if (!studentScores[app.student._id]) {
          studentScores[app.student._id] = {
            student: app.student,
            score: 0,
            applications: 0
          };
        }
        
        studentScores[app.student._id].applications += 1;
        
        // Score based on application status
        if (app.status === 'Selected') studentScores[app.student._id].score += 5;
        else if (app.status === 'Under Review') studentScores[app.student._id].score += 2;
        else studentScores[app.student._id].score += 1;
      }
    });

    // Get top 5 students
    const topStudents = Object.values(studentScores)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5)
      .map(item => item.student._id);

    // Check if analytics already exists for this time period
    const existingAnalytics = await Analytics.findOne({
      faculty: facultyId,
      generatedAt: { $gte: new Date(new Date().setHours(0, 0, 0, 0)) }
    });

    let analytics;
    if (existingAnalytics) {
      // Update existing analytics
      analytics = await Analytics.findByIdAndUpdate(
        existingAnalytics._id,
        {
          applicationCount,
          skillTrends,
          topStudents,
          generatedAt: new Date()
        },
        { new: true }
      );
    } else {
      // Create new analytics
      analytics = new Analytics({
        faculty: facultyId,
        opportunity: opportunityIds[0], // Reference to first opportunity
        applicationCount,
        skillTrends,
        topStudents,
        generatedAt: new Date()
      });
      await analytics.save();
    }

    // Get detailed information for top students
    const topStudentsDetails = await User.find({ 
      _id: { $in: topStudents } 
    }).select('name email skills');

    // Prepare response with additional details
    const response = {
      applicationCount,
      skillTrends: getTopSkills(skillTrends),
      topStudents: topStudentsDetails,
      applicationsByStatus: getApplicationsByStatus(applications),
      applicationsOverTime: getApplicationsOverTime(applications, startDate),
      opportunitiesData: await getOpportunitiesData(opportunityIds, applications),
      generatedAt: analytics.generatedAt
    };

    res.json(response);
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ error: 'Failed to generate analytics' });
  }
});

// Helper function to get top skills
function getTopSkills(skillTrends) {
  const skillCounts = {};
  skillTrends.forEach(skill => {
    skillCounts[skill] = (skillCounts[skill] || 0) + 1;
  });
  
  return Object.entries(skillCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([skill, count]) => ({ skill, count }));
}

// Helper function to get applications by status
function getApplicationsByStatus(applications) {
  const statusCounts = {
    'Applied': 0,
    'Under Review': 0,
    'Selected': 0,
    'Rejected': 0
  };
  
  applications.forEach(app => {
    statusCounts[app.status] = (statusCounts[app.status] || 0) + 1;
  });
  
  return Object.entries(statusCounts).map(([status, count]) => ({ status, count }));
}

// Helper function to get applications over time
function getApplicationsOverTime(applications, startDate) {
  const timeData = [];
  const currentDate = new Date();
  const timeDiff = currentDate - startDate;
  const daysDiff = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
  
  // Create data points for each day
  for (let i = 0; i <= daysDiff; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    const dateString = date.toISOString().split('T')[0];
    
    const count = applications.filter(app => {
      const appDate = new Date(app.submittedAt).toISOString().split('T')[0];
      return appDate === dateString;
    }).length;
    
    timeData.push({
      date: dateString,
      applications: count
    });
  }
  
  return timeData;
}

// Helper function to get opportunities data
async function getOpportunitiesData(opportunityIds, applications) {
  const opportunities = await Opportunity.find({ _id: { $in: opportunityIds } });
  
  return opportunities.map(opp => {
    const oppApplications = applications.filter(app => 
      app.opportunity.toString() === opp._id.toString()
    );
    
    return {
      _id: opp._id,
      title: opp.title,
      applicationCount: oppApplications.length,
      statusCounts: getApplicationsByStatus(oppApplications)
    };
  });
}

// Get historical analytics data
router.get('/history', auth, async (req, res) => {
  try {
    const facultyId = req.user.id;
    const { limit = 10 } = req.query;
    
    const analyticsHistory = await Analytics.find({ faculty: facultyId })
      .sort({ generatedAt: -1 })
      .limit(parseInt(limit))
      .populate('opportunity', 'title');
    
    res.json(analyticsHistory);
  } catch (error) {
    console.error('Analytics history error:', error);
    res.status(500).json({ error: 'Failed to fetch analytics history' });
  }
});

// Get comparative analytics
router.get('/compare', auth, async (req, res) => {
  try {
    const facultyId = req.user.id;
    const { period1 = 'month', period2 = 'previous' } = req.query;
    
    // Get current period data
    const currentData = await generateComparativeData(facultyId, period1);
    
    // Get comparison period data
    let comparisonStartDate;
    if (period2 === 'previous') {
      // Compare with previous period of same length
      comparisonStartDate = new Date(currentData.startDate);
      const periodLength = new Date() - currentData.startDate;
      comparisonStartDate.setTime(comparisonStartDate.getTime() - periodLength);
    } else {
      // Compare with specific period
      comparisonStartDate = calculateStartDate(period2);
    }
    
    const comparisonData = await generateComparativeData(facultyId, period2, comparisonStartDate);
    
    res.json({
      currentPeriod: currentData,
      comparisonPeriod: comparisonData,
      comparison: {
        applicationGrowth: calculateGrowth(currentData.applicationCount, comparisonData.applicationCount),
        topSkillsChange: compareSkills(currentData.skillTrends, comparisonData.skillTrends)
      }
    });
  } catch (error) {
    console.error('Comparative analytics error:', error);
    res.status(500).json({ error: 'Failed to generate comparative analytics' });
  }
});

// Helper function for comparative analytics
async function generateComparativeData(facultyId, period, customStartDate = null) {
  let startDate = customStartDate || calculateStartDate(period);
  
  const opportunities = await Opportunity.find({ faculty: facultyId });
  const opportunityIds = opportunities.map(opp => opp._id);
  
  const applications = await Application.find({
    opportunity: { $in: opportunityIds },
    submittedAt: { $gte: startDate }
  }).populate('student', 'skills');
  
  const applicationCount = applications.length;
  
  const skillTrends = [];
  applications.forEach(app => {
    if (app.student && app.student.skills) {
      skillTrends.push(...app.student.skills);
    }
  });
  
  return {
    startDate,
    endDate: new Date(),
    applicationCount,
    skillTrends: getTopSkills(skillTrends)
  };
}

// Helper function to calculate start date based on period
function calculateStartDate(period) {
  const startDate = new Date();
  
  switch (period) {
    case 'week':
      startDate.setDate(startDate.getDate() - 7);
      break;
    case 'month':
      startDate.setMonth(startDate.getMonth() - 1);
      break;
    case 'quarter':
      startDate.setMonth(startDate.getMonth() - 3);
      break;
    case 'year':
      startDate.setFullYear(startDate.getFullYear() - 1);
      break;
    default:
      startDate.setMonth(startDate.getMonth() - 1);
  }
  
  return startDate;
}

// Helper function to calculate growth percentage
function calculateGrowth(current, previous) {
  if (previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
}

// Helper function to compare skills between periods
function compareSkills(currentSkills, previousSkills) {
  const currentMap = new Map(currentSkills.map(item => [item.skill, item.count]));
  const previousMap = new Map(previousSkills.map(item => [item.skill, item.count]));
  
  const result = [];
  
  // Check for new skills
  for (const [skill, count] of currentMap) {
    if (!previousMap.has(skill)) {
      result.push({ skill, change: 'new', count });
    }
  }
  
  // Check for removed skills
  for (const [skill, count] of previousMap) {
    if (!currentMap.has(skill)) {
      result.push({ skill, change: 'removed', previousCount: count });
    }
  }
  
  // Check for changed skills
  for (const [skill, currentCount] of currentMap) {
    if (previousMap.has(skill)) {
      const previousCount = previousMap.get(skill);
      const change = calculateGrowth(currentCount, previousCount);
      if (Math.abs(change) > 5) { // Only include significant changes
        result.push({ 
          skill, 
          change: change > 0 ? 'increased' : 'decreased', 
          changePercentage: change,
          currentCount,
          previousCount
        });
      }
    }
  }
  
  return result;
}

module.exports = router;