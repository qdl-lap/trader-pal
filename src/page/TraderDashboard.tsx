import React from 'react'


const URLS = {
    completeTradingDecision: 'http://localhost:8000/complete-trading-decision',
    dailyReviewSystem: 'http://localhost:8000/daily-review',
    portfolioManager: 'http://localhost:8000/isa-portfolio'
};

const TraderDashboard = () => {
    const [ticker, setTicker] = React.useState('');
    const [timeframe, setTimeframe] = React.useState('');
    const [apiResponse, setApiResponse] = React.useState<string | null>(null);
    const [endpointKey, setEndpointKey] = React.useState<string>('');



    // React.useEffect(() => {
    //     const fetchEndpoints = async () => {
    //         try {
    //             // Fetch OpenAPI schema
    //             const res = await fetch('http://127.0.0.1:8000/openapi.json');
    //             const schema = await res.json();

    //             // Get all paths and methods
    //             const endpoints: { path: string; method: string }[] = [];
    //             Object.entries(schema.paths).forEach(([path, methods]) => {
    //                 Object.keys(methods as object).forEach((method) => {
    //                     endpoints.push({ path, method });
    //                 });
    //             });

    //             // Call each endpoint (GET only for safety)
    //             for (const ep of endpoints) {
    //                 if (ep.method.toLowerCase() === 'get') {
    //                     try {
    //                         const resp = await fetch(`http://127.0.0.1:8000${ep.path}`);
    //                         const data = await resp.json();
    //                         console.log(`Response from ${ep.method.toUpperCase()} ${ep.path}:`, data);
    //                     } catch (err) {
    //                         console.error(`Error calling ${ep.method.toUpperCase()} ${ep.path}:`, err);
    //                     }
    //                 }
    //             }
    //         } catch (error) {
    //             console.error('Failed to fetch OpenAPI schema:', error);
    //         }
    //     };

    //     fetchEndpoints();
    // }, []);
    function handleButtonClick(event: React.MouseEvent<HTMLButtonElement>): void {
        event.preventDefault();
        const base_url = URLS[endpointKey as keyof typeof URLS];
        console.log('Selected endpoint:', base_url);
        const full_url = `${base_url}?ticker=${ticker}&timeframe=${timeframe}`;
        console.log('Full URL:', full_url);
        // Use state for ticker and timeframe
        // (Assume state is defined above)
        fetch(full_url)
            .then(res => res.json())
            .then(data => {
                console.log('API response:', data);
                setApiResponse(JSON.stringify(data, null, 3));
            })
            .catch(err => {
                console.error('API error:', err);
                setApiResponse('Error: ' + err);
            });
    }

    return (
        <div>
            <h1 className="text-center text-5xl font-bold my-8">Trader Dashboard</h1>
            <div className="flex justify-center">

                <div className="flex flex-col gap-4 items-center">

                    <select
                        value={endpointKey}
                        onChange={e => {
                            setEndpointKey(e.target.value);
                            // Reset other fields when endpoint changes
                            setTicker("");
                            setTimeframe("");
                            setApiResponse(null);
                        }}
                        className="px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                        <option value="" disabled>
                            Select an endpoint...
                        </option>
                        {Object.keys(URLS).map((key) => (
                            <option key={key} value={key}>
                                {key}
                            </option>
                        ))}
                    </select>
                    {/* Disable inputs if no endpoint selected */}
                    <input
                        type="text"
                        placeholder="Ticker"
                        value={ticker}
                        onChange={e => setTicker(e.target.value)}
                        className="px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        disabled={!endpointKey}
                    />
                    <input
                        type="text"
                        placeholder="Timeframe"
                        value={timeframe}
                        onChange={e => setTimeframe(e.target.value)}
                        className="px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        disabled={!endpointKey}
                    />
                    <button
                        onClick={handleButtonClick}
                        className="px-6 py-2 rounded-lg bg-gradient-to-r 
                                from-blue-600 to-indigo-700 text-white 
                                font-semibold shadow-md transition-all 
                                duration-200 hover:from-blue-700 
                                hover:to-indigo-800 
                                hover:shadow-lg 
                                hover:text-yellow-400
                                hover:scale-105 cursor-pointer"
                    >
                        Click Me
                    </button>
                    {apiResponse && (() => {
                        let data: any;
                        try {
                            data = JSON.parse(apiResponse);
                        } catch {
                            return (
                                <pre className="mt-4 p-4 bg-gray-100 border rounded-md w-200 h-400 overflow-auto">
                                    {apiResponse}
                                </pre>
                            );
                        }

                        // Define some subtle background colors
                        const bgColors = [
                            "bg-gray-100",
                            "bg-blue-50",
                            "bg-green-50",
                            "bg-yellow-50",
                            "bg-purple-50"
                        ];

                        // Recursive component to render expandable objects
                        const ExpandableObject: React.FC<{ obj: any; level?: number }> = ({ obj, level = 0 }) => {
                            const [expanded, setExpanded] = React.useState<{ [key: string]: boolean }>({});
                            return (
                                <div className={`flex flex-col gap-2 pl-${level * 4}`}>
                                    {Object.entries(obj).map(([key, value], idx) => {
                                        const isObject = value && typeof value === "object" && !Array.isArray(value);
                                        const isArray = Array.isArray(value);
                                        return (
                                            <div
                                                key={key}
                                                className={`flex items-start gap-2 p-2 rounded ${bgColors[(level + idx) % bgColors.length]}`}
                                            >
                                                <label className="font-semibold min-w-[120px]">
                                                    {isObject || isArray ? (
                                                        <button
                                                            type="button"
                                                            className="mr-2 text-blue-600 underline"
                                                            onClick={() =>
                                                                setExpanded((prev) => ({
                                                                    ...prev,
                                                                    [key]: !prev[key]
                                                                }))
                                                            }
                                                        >
                                                            {expanded[key] ? "▼" : "▶"}
                                                        </button>
                                                    ) : null}
                                                    {key}:
                                                </label>
                                                {isObject && expanded[key] ? (
                                                    <div className="flex-1">
                                                        <ExpandableObject obj={value} level={level + 1} />
                                                    </div>
                                                ) : isArray && expanded[key] ? (
                                                    <div className="flex-1 flex flex-col gap-1">
                                                        {value.map((item: any, i: number) =>
                                                            typeof item === "object" ? (
                                                                <ExpandableObject key={i} obj={item} level={level + 1} />
                                                            ) : (
                                                                <input
                                                                    key={i}
                                                                    type="text"
                                                                    readOnly
                                                                    value={String(item)}
                                                                    className="flex-1 px-2 py-1 border rounded bg-white"
                                                                />
                                                            )
                                                        )}
                                                    </div>
                                                ) : isObject || isArray ? (
                                                    <span className="italic text-gray-500">{"{...}"}</span>
                                                ) : (
                                                    <input
                                                        type="text"
                                                        readOnly
                                                        value={String(value)}
                                                        className="flex-1 px-2 py-1 border rounded bg-white"
                                                    />
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            );
                        };

                        return (
                            <div className="mt-4 p-4 border rounded-md w-300 h-400 overflow-auto flex flex-col gap-3">
                                <ExpandableObject obj={data} />
                            </div>
                        );
                    })()}
                </div>
            </div>
        </div>
    )
}

export default TraderDashboard;
