export const handleGoogleAuthSuccess = async (credentialResponse, authLogin) => {
  try {
    const res = await fetch('/api/auth/google', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: credentialResponse.credential })
    });
    const data = await res.json();
    if (res.ok) {
      authLogin(data);
    }
  } catch (err) {
    console.error('Google OAuth sign-in failure:', err);
  }
};
