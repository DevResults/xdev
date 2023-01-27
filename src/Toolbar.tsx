import { Button } from "./Button";
import { getWeekYearDescription } from "./util/getWeekYearDescription";

interface ToolBarProps
{
    week: any, // I've set this to any right now because I don't know I couldn't recall if it's a good practice to pass the state and setState function like this
    setWeek: any
}

export const Toolbar = ({ week, setWeek }:ToolBarProps) => {
    const navigateTo = (diff: number) => { 
        setWeek({ startOfWeek: week.startOfWeek.plusDays(diff) , endOfWeek: week.endOfWeek.plusDays(diff) });
    }
    
    return (
        <div className="flex flex-row">
        <span>
          <button
            type="button"
          >
            Today
          </button>
          <Button
            onClick={() => navigateTo(-7)}
            className="m-2"
          >
            <span>Previous</span>
          </Button>
          <Button
            onClick={() => navigateTo(7)}
            className="m-2"
          >
            <span>
              Next
            </span>
          </Button>
        </span>
        <span>{getWeekYearDescription(week.startOfWeek, week.endOfWeek)}</span>
      </div>
    )
}
