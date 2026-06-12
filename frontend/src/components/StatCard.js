import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

export default function StatCard({ title, value, change, changeType, icon: Icon }) {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="mt-2 text-2xl font-bold text-white">{value}</p>
        </div>
        <div className="bg-emerald-500/10 p-3 rounded-xl">
          <Icon className="h-6 w-6 text-emerald-400" />
        </div>
      </div>
      {change && (
        <div className="mt-4 flex items-center text-sm">
          {changeType === 'positive' ? (
            <ArrowUpRight className="h-4 w-4 text-emerald-400 mr-1" />
          ) : changeType === 'negative' ? (
            <ArrowDownRight className="h-4 w-4 text-red-400 mr-1" />
          ) : (
            <Minus className="h-4 w-4 text-gray-500 mr-1" />
          )}
          <span className={changeType === 'positive' ? 'text-emerald-400 font-medium' : changeType === 'negative' ? 'text-red-400 font-medium' : 'text-gray-500'}>
            {change}
          </span>
        </div>
      )}
    </div>
  );
}
