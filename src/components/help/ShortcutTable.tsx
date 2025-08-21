import  React from 'react'

const shortcuts = [
  { action: 'Save Circuit', shortcut: 'Ctrl+S', scope: 'Editor' },
  { action: 'Undo', shortcut: 'Ctrl+Z', scope: 'Editor' },
  { action: 'Redo', shortcut: 'Ctrl+Shift+Z', scope: 'Editor' },
  { action: 'Clear Circuit', shortcut: 'Ctrl+N', scope: 'Editor' },
  { action: 'Zoom In', shortcut: 'Ctrl++', scope: 'Editor' },
  { action: 'Zoom Out', shortcut: 'Ctrl+-', scope: 'Editor' },
  { action: 'Reset Zoom', shortcut: 'Ctrl+0', scope: 'Editor' },
  { action: 'Select All', shortcut: 'Ctrl+A', scope: 'Editor' },
  { action: 'Delete Gate', shortcut: 'Delete', scope: 'Editor' },
  { action: 'Copy Gate', shortcut: 'Ctrl+C', scope: 'Editor' }
]

export default function ShortcutTable() {
  return (
    <div className="overflow-x-auto" data-testid="help-shortcuts-table">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th scope="col" className="text-left py-3 px-4 font-medium text-text-primary">Action</th>
            <th scope="col" className="text-left py-3 px-4 font-medium text-text-primary">Shortcut</th>
            <th scope="col" className="text-left py-3 px-4 font-medium text-text-primary">Scope</th>
          </tr>
        </thead>
        <tbody>
          {shortcuts.map((shortcut, index) => (
            <tr key={index} className="border-b border-gray-100">
              <td className="py-3 px-4 text-text-primary">{shortcut.action}</td>
              <td className="py-3 px-4">
                <kbd className="px-2 py-1 bg-gray-100 rounded text-xs font-mono">
                  {shortcut.shortcut}
                </kbd>
              </td>
              <td className="py-3 px-4 text-text-secondary">{shortcut.scope}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
 