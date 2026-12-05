import React from 'react'

const Page = () => {
  const responseData = {
    trip_summary: {
      from: "Mumbai",
      to: "Goa",
      travel_dates: ["2025-04-01", "2025-04-10"],
      total_budget: 20000.0,
      currency: "INR"
    },
    transport: {
      selected: "flight",
      options: [
        { mode: "flight", cost: 8000, duration: "1h30m" }
      ]
    },
    budget: {
      transport: 8000,
      accommodation: 6000,
      activities: 4000,
      food: 4000,
      contingency: 2000,
      remaining: 0
    },
    itinerary: [
      {
        day: 1,
        date: "2025-04-01",
        activities: [
          "Beach exploration",
          "Museum",
          "Waterfall"
        ],
        transport_used: "taxi"
      },
      {
        day: 2,
        date: "2025-04-02",
        activities: [
          "Beach volleyball",
          "Snorkeling",
          "Dinner at a local restaurant"
        ],
        transport_used: "bus"
      }
    ]
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 bg-white">

    {/* Page Header */}
    <div className="mb-10 border-b pb-6">
        <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold mb-3">
        API Documentation
        </span>

        <h1 className="text-4xl font-extrabold text-gray-900 mb-3">
        Travel Itinerary API
        </h1>

        <p className="text-gray-600 text-lg">
        Generate personalized travel itineraries with intelligent
        budget allocation, transportation options, and daily
        activity planning.
        </p>
    </div>

    {/* Rules Section */}
    <section className="mb-10 bg-amber-50 border border-amber-200 rounded-xl p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <span>⚠️</span> API Rules & Guidelines
        </h2>

        <ul className="space-y-3 text-gray-700">
        <li className="flex items-start gap-2">
            <span className="text-green-600">✓</span>
            Dates must strictly follow the <code className="bg-white px-2 py-1 rounded text-sm font-semibold">YYYY-MM-DD</code> format.
        </li>
        <li className="flex items-start gap-2">
            <span className="text-green-600">✓</span>
            The start date must be earlier than or equal to the end date.
        </li>
        <li className="flex items-start gap-2">
            <span className="text-green-600">✓</span>
            Number of people must be a positive integer.
        </li>
        <li className="flex items-start gap-2">
            <span className="text-green-600">✓</span>
            Budget must be a positive numeric value.
        </li>
        <li className="flex items-start gap-2">
            <span className="text-green-600">✓</span>
            All required parameters must be provided.
        </li>
        </ul>
    </section>

    {/* API Overview */}
    <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
        API Overview
        </h2>

        <p className="text-gray-600 leading-7 mb-4">
        The Travel Itinerary API is designed to simplify trip
        planning by generating customized travel plans based on
        user preferences. It considers the destination, travel
        dates, number of travelers, trip purpose, available budget,
        and preferred mode of transportation.
        </p>

        <p className="text-gray-600 leading-7">
        The API automatically organizes transportation,
        accommodation, food, activities, and contingency expenses
        into a structured budget while providing a day-wise
        itinerary for the selected destination.
        </p>
    </section>

    {/* Endpoint */}
    <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
        API Endpoint
        </h2>

        <div className="flex items-center gap-4 bg-gray-900 rounded-xl p-5 shadow-md">
        <span className="bg-green-500 text-white text-sm font-bold px-3 py-2 rounded-md">
            GET
        </span>

        <code className="text-green-300 text-lg font-mono">
            /itinerary/
        </code>
        </div>

        <p className="text-sm text-gray-500 mt-3">
        HTTP Method: GET | Endpoint: /itinerary/
        </p>
    </section>

    {/* Parameters */}
    <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
        Request Parameters
        </h2>

        <p className="text-gray-600 mb-5">
        The following parameters are required to generate a
        personalized travel itinerary.
        </p>

        <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-left text-sm">
            <thead className="bg-gray-100 text-gray-800">
            <tr>
                <th className="p-4 font-bold">Parameter</th>
                <th className="p-4 font-bold">Type</th>
                <th className="p-4 font-bold">Description</th>
            </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
            <tr>
                <td className="p-4 font-semibold text-blue-700">destination</td>
                <td className="p-4">String</td>
                <td className="p-4 text-gray-600">Destination city or country.</td>
            </tr>
            <tr>
                <td className="p-4 font-semibold text-blue-700">start_date</td>
                <td className="p-4">Date</td>
                <td className="p-4 text-gray-600">Trip starting date (YYYY-MM-DD).</td>
            </tr>
            <tr>
                <td className="p-4 font-semibold text-blue-700">end_date</td>
                <td className="p-4">Date</td>
                <td className="p-4 text-gray-600">Trip ending date (YYYY-MM-DD).</td>
            </tr>
            <tr>
                <td className="p-4 font-semibold text-blue-700">number_of_people</td>
                <td className="p-4">Integer</td>
                <td className="p-4 text-gray-600">Total number of travelers.</td>
            </tr>
            <tr>
                <td className="p-4 font-semibold text-blue-700">purpose</td>
                <td className="p-4">String</td>
                <td className="p-4 text-gray-600">Purpose: vacation, business, or pilgrimage.</td>
            </tr>
            <tr>
                <td className="p-4 font-semibold text-blue-700">budget</td>
                <td className="p-4">Float</td>
                <td className="p-4 text-gray-600">Total available trip budget.</td>
            </tr>
            <tr>
                <td className="p-4 font-semibold text-blue-700">location</td>
                <td className="p-4">String</td>
                <td className="p-4 text-gray-600">Current location of travelers.</td>
            </tr>
            <tr>
                <td className="p-4 font-semibold text-blue-700">mode_of_transport</td>
                <td className="p-4">String</td>
                <td className="p-4 text-gray-600">Preferred transportation mode.</td>
            </tr>
            </tbody>
        </table>
        </div>
    </section>

      <h2 className="text-2xl font-bold text-gray-900 mb-3">
        Request Parameters
    </h2>
      <p>
        The response is a JSON object containing the itinerary
        and budget allocation.
      </p>

      <h3>Example Response:</h3>
      <pre className="bg-gray-100 p-4 rounded overflow-x-auto">
        {JSON.stringify(responseData, null, 2)}
      </pre>
    </div>
  );
};

export default Page;
