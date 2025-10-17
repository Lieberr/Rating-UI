import { use } from 'react';
import Rating from './components/Ratting';
import { useState } from 'react';

const App = () => {

  return (
  <>
    <Rating feedbackMessages={[
      '😡 Hate it',
      '😕 Dislike it',
      '😐 Meh',
      '😊 like it',
      '🤩 good',
    ]}
    />
  </>
  )
}

export default App;