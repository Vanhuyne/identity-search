import React from 'react';

interface TrendingItem {
  id: string;
  name: string;
  iconClass: string;
  colorClass: string;
}

const TrendingComponent: React.FC = () => {
  const trendingItems: TrendingItem[] = [
    {
      id: '1',
      name: 'vitalik.eth',
      iconClass: 'fa-brands fa-ethereum',
      colorClass: 'text-blue-500'
    },
    {
      id: '2',
      name: '0xd8da...6045',
      iconClass: 'fa-brands fa-ethereum',
      colorClass: 'text-indigo-500'
    },
    {
      id: '3',
      name: 'jessepollak',
      iconClass: 'fa-brands fa-twitter',
      colorClass: 'text-gray-600'
    },
    {
      id: '4',
      name: 'stani.lens',
      iconClass: 'fa-solid fa-circle',
      colorClass: 'text-green-500'
    },
  ];

  return (
    <div className="flex items-center p-2 rounded-md mb-4 ">
      <span className="font-base mr-4">Example:</span>
      <div className="flex flex-wrap gap-2">
        {trendingItems.map((item) => (
          <div 
            key={item.id} 
            className="flex items-center bg-white px-4 py-2 rounded-md shadow-sm hover:shadow transition-shadow cursor-pointer"
          >
            <span className="mr-2">
              <i className={`${item.iconClass} ${item.colorClass} w-4 h-4`}></i>
            </span>
            <span className="text-sm font-medium">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingComponent;