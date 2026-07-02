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
                        <li><a href="#">Products</a></li>
                        <li><a href="#">Pricing</a></li>
                        <li><a href="#">Solutions</a></li>
                        <li><a href="#">Resources</a></li>
                        <li><a href="#">Customers</a></li>
                        <li><a href="#">Company</a></li>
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