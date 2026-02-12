import { useEffect, useState } from "react";

export default function useGetWeather () {
    const [data, setData] = useState(null);
    let baseUrl = import.meta.env.VITE_OPEN_METEO_API_URL;
    useEffect(() => {
        async function run() {
            try {
                const response = await fetch(`${baseUrl}?latitude=52.52&longitude=13.41&hourly=temperature_2m`);
                
                if (response.ok) {
                    var results = await response.json();
                    setData(results);
                }
                else {
                    throw new Error("Something went wrong");
                }
            } catch (error) {  
                console.error(error);
                throw error;
            }
        }
        
        if (!data || data.length === 0) {
            run()
        }
    }, []);
    
    return {
        data
    }
}