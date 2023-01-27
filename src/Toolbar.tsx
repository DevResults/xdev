import { Button } from "./Button";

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
        <div>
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

  return (
    <div>
      <span>
        <button type="button">Today</button>
        <button type="button" onClick={() => navigateTo(-7)}>
          <div className="flex flex-row align-middle">
            <span className="ml-2">Previous</span>
          </div>
        </button>
        <button type="button" onClick={() => navigateTo(7)}>
          <div className="flex flex-row align-middle">
            <span className="mr-2">Next</span>
          </div>
        </button>
      </span>

      {/*TODO: Add logic for displaying the label accordingly to the week */}
      <span>January 2023</span>
    </div>
  )
}
