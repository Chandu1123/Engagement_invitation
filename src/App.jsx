import React, { useEffect } from 'react';
import invitationConfig from './config';
import InvitationBook from './components/InvitationBook';

export default function App() {
  useEffect(() => {
    const { groomFirstName, brideFirstName, order } = invitationConfig.couple;
    const first = order === 'bride-first' ? brideFirstName : groomFirstName;
    const second = order === 'bride-first' ? groomFirstName : brideFirstName;
    document.title = `Engagement Invitation | ${first} & ${second}`;
  }, []);

  return (
    <main className="invitation-app">
      <InvitationBook config={invitationConfig} />
    </main>
  );
}
