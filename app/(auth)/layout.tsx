// import {ReactNode} from 'react'
// const AuthLayout = ({children}: {children : ReactNode }) => {
//   return (
//     <div className="auth-layout">{children}</div>
//   )
// }
// export default AuthLayout


import { ReactNode } from "react";

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="auth-layout">
      {children}
    </div>
  );
}
