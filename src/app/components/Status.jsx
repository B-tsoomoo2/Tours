export const Status = ({ isLoggedIn }) => (
  <div>{isLoggedIn ? <p>Welcome back!</p> : <p>Please log in.</p>}</div>
);
