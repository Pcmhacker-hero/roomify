import { Box } from "lucide-react";
import Button from "./ui/Button";
import { useOutletContext } from "react-router";

const NavBar = () => {
    const{isSignedIn, userName, userId,signIn,signOut } = useOutletContext<AuthContext>();


    const handleAuthClick = async() =>{
        if(isSignedIn){
            try{
                await signOut();
            } catch(e){
                console.error(`puter logout error ${e}`);
            }
        } else{
            try{
                await signIn();
            } catch(e){
                console.error(`puter login error ${e}`);
            }
        }
    }
    return (
        <header className="navbar">
            <nav className="inner">
                <div className="left">
                    <div className="brand">
                        <Box className="logo"/>
                        <span>
                            Roomify
                        </span>
                    </div>

                    <ul className="links">
                        <a href="#">Products</a>
                        <a href="#">Pricing</a>
                        <a href="#">Solutions</a>
                        <a href="#">Resources</a>
                        <a href="#">Customers</a>
                        <a href="#">Company</a>
                    </ul>
                </div>
                <div className="actions">
                    {isSignedIn ?
                        <>
                            <span className="greeting">
                                {userName ? `HI, ${userName}` : "Signed In"}
                            </span>
                            <Button size="sm" onClick={handleAuthClick}>Log Out</Button>
                        </> :
                        <>
                            <button onClick={handleAuthClick} className="login">
                                Log In
                            </button>

                            <a href="#upload" className="cta">Get Started</a>
                        </>
                    }
                </div>
            </nav>
        </header>
    )
}
export default NavBar;