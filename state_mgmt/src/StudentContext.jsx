import { createContext } from "react";

export const StudentContext=createContext();
export function StudentProvider({childern}){
    const studentname="Hello";

    return(
        <StudentContext.Provider value={studentname}>
            {children}
            </StudentContext.Provider>
    );
}
