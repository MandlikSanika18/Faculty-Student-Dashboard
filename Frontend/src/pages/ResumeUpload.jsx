import { useContext, useState } from 'react';
import axios from '../api/api';
import { AuthContext } from '../context/AuthContext';

function ResumeUpload() {
  const [file, setFile] = useState(null);
  const { token } = useContext(AuthContext);

  const uploadResume = async () => {
    const formData = new FormData();
    formData.append('resume', file);

    await axios.post('/student/upload-resume', formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
    });

    alert('Resume uploaded!');
  };

  return (
    <div>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={uploadResume}>Upload Resume</button>
    </div>
  );
}

export default ResumeUpload;
