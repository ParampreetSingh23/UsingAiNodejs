import React, { useState } from 'react';
import axios from 'axios';

const FormPage = () => {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [responseMessage, setResponseMessage] = useState('');

  const API_ENDPOINT = 'http://localhost:3000/chat';

  // State is updated correctly here
  const handleChange = (e) => {
    setCode(e.target.value);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!code.trim()) {
      setResponseMessage("Please enter code before submitting.");
      return;
    }

    setLoading(true);
    setResponseMessage("Sending code to backend...");

    try {
      const response = await axios.post(API_ENDPOINT, {
        message: code
      });

      console.log('Backend response:', response.text);
      setResponseMessage(`Success! Response: ${JSON.stringify(response.text)}`);
      
      // ✅ OPTIONAL: Clear the textarea after a successful submission
      // setCode('');

    } catch (error) {
      console.error('Submission Error:', error);
      // Ensure the error message is clear
      setResponseMessage(`Error submitting code: ${error.message}. Check the console.`);
    } finally {
      // ✅ CRUCIAL: Set loading back to false here
      setLoading(false); 
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
      <h1>Code Submission Form</h1>
      <form onSubmit={handleSubmit}>
        <textarea 
          placeholder="Enter Code or Message" 
          name="message" 
          onChange={handleChange} 
          value={code} // Binds value to state
          rows="10" 
          cols="50"
          style={{ width: '100%', marginBottom: '10px' }}
          // Disabled ONLY when actively sending the request
          disabled={loading} 
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Code'}
        </button>
      </form>
      
      {responseMessage && (
        <div style={{ marginTop: '20px', border: '1px solid #ddd', padding: '15px', backgroundColor: loading ? '#fffbe6' : '#e6ffe6' }}>
          <strong>Status:</strong> {responseMessage}
        </div>
      )}
    </div>
  )
}

export default FormPage