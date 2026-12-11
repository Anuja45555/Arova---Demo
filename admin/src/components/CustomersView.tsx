import { useState } from 'react';
import { Search } from 'lucide-react';
import type { Customer } from '../types/store';
import { filterCustomers, formatRs } from '../utils/storeLogic';

interface CustomersViewProps {
  customers: Customer[];
}

export function CustomersView({ customers }: CustomersViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const filtered = filterCustomers(customers, searchQuery);

  return (
    <div className="space-y-5">
      {/* Search + Count Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search customers by name, phone, or city..."
            aria-label="Search customers"
            className="w-full h-10 pl-10 pr-3.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600/20 focus:border-purple-600"
          />
        </div>
        <p className="text-xs font-medium text-zinc-500 whitespace-nowrap">
          Showing <span className="font-mono-num text-[#111113]">{filtered.length}</span> of{' '}
          <span className="font-mono-num text-[#111113]">{customers.length}</span> customers
        </p>
      </div>

      {/* Customers Table */}
      <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="py-16 px-6 text-center">
            <p className="text-sm font-semibold text-[#111113]">
              No matching customers
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              Try searching with a different name, phone number, or city.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50/70 text-xs font-medium text-zinc-500">
                  <th className="py-3 px-5 whitespace-nowrap">Name</th>
                  <th className="py-3 px-4 whitespace-nowrap">Phone</th>
                  <th className="py-3 px-4 whitespace-nowrap">City</th>
                  <th className="py-3 px-4 whitespace-nowrap text-right">
                    Total Orders
                  </th>
                  <th className="py-3 px-5 whitespace-nowrap text-right">
                    Total Spent
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-sm">
                {filtered.map((customer) => (
                  <tr
                    key={customer.id}
                    className="hover:bg-zinc-50/80 transition-colors"
                  >
                    <td className="py-3.5 px-5 font-medium text-[#111113] whitespace-nowrap">
                      {customer.name}
                    </td>
                    <td className="py-3.5 px-4 font-mono-num text-xs text-zinc-600 whitespace-nowrap">
                      {customer.phone}
                    </td>
                    <td className="py-3.5 px-4 text-zinc-600 whitespace-nowrap">
                      {customer.city}
                    </td>
                    <td className="py-3.5 px-4 font-mono-num text-[#111113] text-right whitespace-nowrap">
                      {customer.totalOrders}
                    </td>
                    <td className="py-3.5 px-5 font-mono-num font-semibold text-[#111113] text-right whitespace-nowrap">
                      {formatRs(customer.totalSpent)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
