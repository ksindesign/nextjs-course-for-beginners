'use client';

import { useState } from 'react';

async function makePostRequest() {
  // use/${process.env.NEXT_URL/api/hello` as the URL for server components
  const res = await fetch(`/api/hello`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name: 'Jack' }),
  });

  const data = await res.json();
  return { data };
}

export default function Friends() {
  const [message, setMessage] = useState('');
  const onClick = async () => {
    const { data } = await makePostRequest();
    setMessage(data.message);
  };
  return (
    <h1>
      {' '}
      Heyy Friends, {message} <button onClick={onClick}> Click Here</button>
    </h1>
  );
}
