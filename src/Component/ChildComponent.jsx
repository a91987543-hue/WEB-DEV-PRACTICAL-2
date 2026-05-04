import React from 'react';

function ChildComponent(props) {
  return (
    <div style={{ marginTop: '20px', color: '#007bff' }}>
      <h2>Child Component Display</h2>
      
      <p><strong>Name:</strong> {props.userName}</p>
      <p><strong>Age:</strong> {props.userAge}</p>
      
      <div>
        <strong>Hobbies:</strong>
        <ul>
          {props.userHobbies.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ChildComponent;