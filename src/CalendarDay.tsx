import { DoneData } from "./types";

interface CalendarDayProps{
    date: Date,
    dones: DoneData[]
}

export const CalendarDay = ({ date, dones } : CalendarDayProps) => {
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return (
    <div className="block max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
        <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{daysOfWeek[date.getUTCDay()]}</h2>
        <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{date.getUTCDate()}</h2>
        <div className="font-normal text-gray-700 dark:text-gray-400">
            <ul>
                {dones.map(({ id, content}) =>
                    <li key={id}>
                        <p>
                            {content}
                        </p>
                    </li>
                )}
            </ul>
        </div>
    </div>);
}