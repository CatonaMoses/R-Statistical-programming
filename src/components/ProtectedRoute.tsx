// // src/components/ProtectedRoute.jsx
// import { useEffect, useState } from "react";
// import { Navigate } from "react-router-dom";

// const isTokenValid = (token: string) => {
//   if (!token) return false;

//   try {
//     const payload = JSON.parse(atob(token.split(".")[1])); // decode JWT
//     const now = Math.floor(Date.now() / 1000); // current time in seconds
//     return payload.exp > now;
//   } catch {
//     return false;
//   }
// };

// const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
//   const [valid, setValid] = useState(true);

//   useEffect(() => {
//     const stored = localStorage.getItem("ensulo-auth");
//     const token = stored ? JSON.parse(stored)?.token : null;

//     if (!token || !isTokenValid(token)) {
//       localStorage.removeItem("ensulo-auth");
//       setValid(false);
//     } else {
//       // Optional: set timer to auto logout when token expires
//       const payload = JSON.parse(atob(token.split(".")[1]));
//       const expiry = payload.exp * 1000 - Date.now();
//       const timeout = setTimeout(() => {
//         localStorage.removeItem("ensulo-auth");
//         setValid(false);
//       }, expiry);

//       return () => clearTimeout(timeout);
//     }
//   }, []);

//   if (!valid) return <Navigate to="/login" replace />;

//   return children;
// };

// export default ProtectedRoute;
