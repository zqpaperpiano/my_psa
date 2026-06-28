import React, { useEffect, useState } from 'react'
import Header from '../components/Header'

const TimelinePage = () => {
  const [searchInput, setSearchInput] = useState('');
  const [dateArrs, setDateArrs] = useState([]);
  const [features, setFeatures ] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13]);

  const clearInputBox = () => {
    setSearchInput('');
  }

  const formatDate = (date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return `${day}/${month}`;
  };

  const generateNumWeeks = (startDate, numWeeks) => {
  const dates = [];

  for(let i = 0; i < numWeeks; ++i){
    const weekStart = new Date(startDate);
    weekStart.setDate(weekStart.getDate() + i * 7);

    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 6);

    dates.push([formatDate(weekStart), '-', formatDate(weekEnd)]);
  }

  return dates;
};

  useEffect(() => {
    const today = new Date();
    setDateArrs(() => {
      return generateNumWeeks(today, 8);
    })
  }, [])

  useEffect(() => {
    console.log(dateArrs);
  }, [dateArrs])


  return (
    <div className="h-screen bg-cottage-base flex flex-col">
        <div className="h-1/10 w-full">
          <Header />
        </div>

        {/* //search bar + indicators */}
        <div className="w-full h-1/10 flex p-5 gap-5">

          {/* //search bar */}
          <div className="relative border-2 border-cottage-border bg-cottage-surface rounded-lg w-1/4 flex items-center justiify-center">
            <input className="h-full w-full px-2 py-2 bg-cottage-surface rounded-lg focus:outline-border-cottage-pink"
              placeholder='Search Feature'
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          {
            searchInput.length > 0 &&
            <p className="absolute right-2 rounded-full bg-cottage-base opacity-90 w-5 h-5 rounded-full flex items-center justify-center
              text-xs hover:cursor-pointer hover:opacity-60
              select-none
            "
              onClick={() => {clearInputBox()}}
            > X </p>
          }
          </div>

          {/* //indicators */}
          <div className="flex h-full py-2 w-fit px-2">
            <div className="h-full w-fit px-2 flex gap-1 items-center justify-center">
                <div className="h-3 aspect-square bg-phase-prep rounded-sm"></div>
                <p className="text-cottage-text-secondary">Preparation</p>
            </div>

            <div className="h-full w-fit px-2 flex gap-1 items-center justify-center">
                <div className="h-3 aspect-square bg-phase-dev rounded-sm"></div>
                <p className="text-cottage-text-secondary">Development</p>
            </div>

            <div className="h-full w-fit px-2 flex gap-1 items-center justify-center">
                <div className="h-3 aspect-square bg-phase-qa rounded-sm"></div>
                <p className="text-cottage-text-secondary">QA</p>
            </div>

            <div className="h-full w-fit px-2 flex gap-1 items-center justify-center">
                <div className="h-3 aspect-square bg-phase-post rounded-sm"></div>
                <p className="text-cottage-text-secondary">Post-Launch</p>
            </div>
          
          </div>

        </div>

        {/* //the actual timeline componetn */}
      <div className="h-4/5 w-full px-5 flex flex-col min-h-0">
        <div className="w-full flex-1 bg-cottage-surface border-2 border-cottage-border rounded-lg flex flex-col min-h-0">

        </div>
      </div>
    </div>
  )
}

export default TimelinePage