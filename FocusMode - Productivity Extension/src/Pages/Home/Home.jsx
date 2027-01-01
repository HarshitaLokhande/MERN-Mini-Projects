import "./Home.css";
import { useBrowser } from "../../context/browser-context.jsx";

export const Home = () => {
    const {name,browserDispatch} = useBrowser();
    const handleNameChange = (event) => {
    if (event.key === "Enter" && event.target.value.trim().length > 0) {
        browserDispatch({
            type: "USER_NAME",
            payload: event.target.value.trim()
        });

        localStorage.setItem("userName", event.target.value.trim());
    }
};
    const handleFormSubmit = (event) => {
        event.preventDefault();
    }
    return(
        <div className="home-container d-flex direction-column align-center gap-lg">
            <h1 className="main-heading">Browser Extension</h1>
            <div className="user-details d-flex direction-column gap">
                <span className="heading-1">Hello, What's your name ?</span>
                <form onSubmit={handleFormSubmit}>
                    <input className="input" onKeyDown={handleNameChange}
/>
                </form>
            </div>
        </div>
    )
}