interface FilterBarProps {
    selectedFilters: string[];
    onFilterToggle: (filter: string) => void;
    taskCounts: { [key: string]: number };
}

const categories = {
    trabajo: 'Trabajo',
    universidad: 'Universidad',
    PREDA: 'PREDA',
    FSD: 'FSD'
};

export default function FilterBar({ selectedFilters, onFilterToggle, taskCounts }: FilterBarProps) {
    const isSelected = (filter: string) => selectedFilters.includes(filter);

    return (
        <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
            <div className="flex flex-wrap gap-2">
                {Object.entries(categories).map(([key, label]) => (
                    <button
                        key={key}
                        onClick={() => onFilterToggle(key)}
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                            isSelected(key)
                                ? 'bg-green-600 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                    >
                        {label} ({taskCounts[key] || 0})
                    </button>
                ))}
            </div>
        </div>
    );
}