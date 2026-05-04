import React from 'react';
import ChildComponent from './Component/Childcomponent';


function ParentComponent() {
  // Defining the 3 variables
  const name = "Ayush";
  const age = 25;
  const hobby = ["Football", "Sports", "Coding"];

  return (
    // Inline CSS 
    <div style={{ padding: '20px', border: '2px solid #333', borderRadius: '10px' }}> 
    
      <h1>Parent Component</h1>
      <p>Sending data to child...</p>
      <hr />
      
      
      < ChildComponent
        userName={name} 
        userAge={age} 
        userHobbies={hobby} 
      />
    </div>
  );
}

export default ParentComponent;