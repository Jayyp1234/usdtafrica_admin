import React, { useRef, useEffect } from 'react';
import { 
  MoreVertical, 
  Eye, 
  CreditCard, 
  Users, 
  Bell, 
  FileText, 
  Building, 
  Wallet,
  Activity,
  Edit,
  Shield,
  Ban,
  UserCheck
} from 'lucide-react';

interface UserActionsDropdownProps {
  user: any;
  isOpen: boolean;
  onToggle: () => void;
  onActionClick: (action: string, user: any) => void;
  actions?: Array<{
    id: string;
    label: string;
    icon?: React.ElementType;
    danger?: boolean;
  }>;
}

const UserActionsDropdown: React.FC<UserActionsDropdownProps> = ({
  user,
  isOpen,
  onToggle,
  onActionClick,
  actions,
}) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        onToggle();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onToggle]);

  const defaultActions = [
    { id: "view", label: "View Details", icon: Eye },
    { id: "edit", label: "Edit User", icon: Edit },
    { id: "transactions", label: "View Transactions", icon: CreditCard },
    {
      id: "disable",
      label: user.is_suspended ? "Enable Account" : "Disable Account",
      icon: Ban,
      danger: !user.is_suspended,
    },
  ];
  const actionsToRender =
    actions && actions.length > 0 ? actions : defaultActions;

  const handleActionClick = (e: React.MouseEvent, actionId: string) => {
    e.stopPropagation();
    onActionClick(actionId, user);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        className="p-2 text-gray-400 rounded-lg hover:text-gray-600 hover:bg-gray-100"
      >
        <MoreVertical size={16} />
      </button>

      {isOpen && (
        <div
          className="absolute right-0 z-50 w-64 max-w-xs mt-2 bg-white border border-gray-200 rounded-lg shadow-lg dark:bg-gray-800 dark:border-gray-700 overflow-auto max-h-96"
        >
          <div className="py-1">
            {actionsToRender.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.id}
                  onClick={(e) => handleActionClick(e, action.id)}
                  className={`w-full flex items-center px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-700 ${
                    action.danger
                      ? "text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300"
                      : "text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100"
                  }`}
                >
                  {Icon ? (
                    <Icon size={16} className="mr-3 text-gray-400" />
                  ) : null}
                  {action.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default UserActionsDropdown;