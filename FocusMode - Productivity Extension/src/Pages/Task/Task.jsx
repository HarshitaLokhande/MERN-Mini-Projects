import "./Task.css";
import { time , useBrowser } from "../../context/browser-context.jsx";

export const Task = () => {

    const {time , browserDispatch} = useBrowser();
    
    function clock() {
        const today = new Date();

        const hours = today.getHours();
        const minutes = today.getMinutes();

        const hour = hours < 10 ? "0" + hours : hours;
        const minute = minutes < 10 ? "0" + minutes : minutes;

        const currentTime = hour + ":" + minute;
        setTimeout(clock, 1000);

        browserDispatch({
            type: "TIME",
            payload: currentTime
        });
        browserDispatch({
            type: "MESSAGE",
            payload: hours
        });
    }

    return(
        <div className="task-container">
            <span className=" time">{time}</span>
        </div>
    )
}