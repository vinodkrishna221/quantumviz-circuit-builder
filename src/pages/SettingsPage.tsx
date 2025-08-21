import  React, { useState } from 'react'
import { toast } from 'sonner'
import { useUIStore } from '../stores/uiStore'
import AppLayout from '../components/layout/AppLayout'
import { Save, RotateCcw, Check } from 'lucide-react'

export default function SettingsPage() {
  const [hasChanges, setHasChanges] = useState(false)
  const store = useUIStore()

  const handleSave = () => {
    setHasChanges(false)
    toast.success('Settings saved', {
      icon: <Check className="w-4 h-4" />,
    })
  }

  const handleReset = () => {
    store.resetToDefaults()
    setHasChanges(false)
    toast.success('Settings reset to defaults')
  }

  const updateSetting = (setter: () => void) => {
    setter()
    setHasChanges(true)
  }

  return (
    <AppLayout>
      <div className="p-6" data-testid="page-settings">
        <div className="max-w-3xl mx-auto py-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-semibold text-text-primary">Settings</h1>
            <div className="flex gap-2">
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-text-secondary hover:text-text-primary border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                data-testid="btn-reset-settings"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
              <button
                onClick={handleSave}
                disabled={!hasChanges}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-accent-primary text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                data-testid="btn-save-settings"
              >
                <Save className="w-4 h-4" />
                Save
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {/* Appearance */}
            <div className="bg-secondary rounded-2xl shadow-md p-6" data-testid="settings-appearance">
              <h2 className="text-lg font-semibold text-text-primary mb-4">Appearance</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-3">Theme</label>
                  <div className="flex gap-4">
                    {(['light', 'dark', 'high-contrast'] as const).map((theme) => (
                      <label key={theme} className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="theme"
                          value={theme}
                          checked={store.theme === theme}
                          onChange={(e) => updateSetting(() => store.setTheme(e.target.value as any))}
                          className="sr-only"
                        />
                        <div className={`w-4 h-4 border-2 rounded-full mr-2 ${
                          store.theme === theme 
                            ? 'border-accent-primary bg-accent-primary' 
                            : 'border-gray-300'
                        }`}>
                          {store.theme === theme && <div className="w-2 h-2 bg-white rounded-full m-0.5" />}
                        </div>
                        <span className="text-sm text-text-primary capitalize">{theme.replace('-', ' ')}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={store.reduceMotion}
                      onChange={(e) => updateSetting(() => store.setReduceMotion(e.target.checked))}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 border-2 rounded mr-3 flex items-center justify-center ${
                      store.reduceMotion ? 'border-accent-primary bg-accent-primary' : 'border-gray-300'
                    }`}>
                      {store.reduceMotion && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <span className="text-sm text-text-primary">Reduce motion</span>
                  </label>
                  <p className="text-xs text-text-secondary mt-1 ml-8">Disable animations and transitions</p>
                </div>
              </div>
            </div>

            {/* Editor Defaults */}
            <div className="bg-secondary rounded-2xl shadow-md p-6" data-testid="settings-editor">
              <h2 className="text-lg font-semibold text-text-primary mb-4">Editor Defaults</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="qubits" className="block text-sm font-medium text-text-primary mb-2">
                    Default Qubits
                  </label>
                  <input
                    id="qubits"
                    type="number"
                    min="1"
                    max="16"
                    value={store.defaultQubits}
                    onChange={(e) => updateSetting(() => store.setDefaultQubits(Math.max(1, parseInt(e.target.value) || 1)))}
                    className="w-full p-2 border border-gray-200 rounded-xl focus:outline-none focus:border-accent-primary"
                  />
                  <p className="text-xs text-text-secondary mt-1">Number of qubits for new circuits</p>
                </div>
                <div>
                  <label htmlFor="timesteps" className="block text-sm font-medium text-text-primary mb-2">
                    Default Timesteps
                  </label>
                  <input
                    id="timesteps"
                    type="number"
                    min="1"
                    value={store.defaultTimesteps}
                    onChange={(e) => updateSetting(() => store.setDefaultTimesteps(Math.max(1, parseInt(e.target.value) || 1)))}
                    className="w-full p-2 border border-gray-200 rounded-xl focus:outline-none focus:border-accent-primary"
                  />
                </div>
                <div>
                  <label htmlFor="density" className="block text-sm font-medium text-text-primary mb-2">
                    Grid Density
                  </label>
                  <select
                    id="density"
                    value={store.gridDensity}
                    onChange={(e) => updateSetting(() => store.setGridDensity(e.target.value as any))}
                    className="w-full p-2 border border-gray-200 rounded-xl focus:outline-none focus:border-accent-primary"
                  >
                    <option value="compact">Compact</option>
                    <option value="standard">Standard</option>
                    <option value="comfortable">Comfortable</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="colorScheme" className="block text-sm font-medium text-text-primary mb-2">
                    Gate Colors
                  </label>
                  <select
                    id="colorScheme"
                    value={store.gateColorScheme}
                    onChange={(e) => updateSetting(() => store.setGateColorScheme(e.target.value as any))}
                    className="w-full p-2 border border-gray-200 rounded-xl focus:outline-none focus:border-accent-primary"
                  >
                    <option value="vibrant">Vibrant</option>
                    <option value="mono">Monochrome</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Accessibility */}
            <div className="bg-secondary rounded-2xl shadow-md p-6" data-testid="settings-accessibility">
              <h2 className="text-lg font-semibold text-text-primary mb-4">Accessibility</h2>
              <div className="space-y-4">
                <div>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={store.keyboardTooltips}
                      onChange={(e) => updateSetting(() => store.setKeyboardTooltips(e.target.checked))}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 border-2 rounded mr-3 flex items-center justify-center ${
                      store.keyboardTooltips ? 'border-accent-primary bg-accent-primary' : 'border-gray-300'
                    }`}>
                      {store.keyboardTooltips && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <span className="text-sm text-text-primary">Show keyboard shortcuts</span>
                  </label>
                  <p className="text-xs text-text-secondary mt-1 ml-8">Display shortcut hints in tooltips</p>
                </div>
                <div>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={store.largeHitTargets}
                      onChange={(e) => updateSetting(() => store.setLargeHitTargets(e.target.checked))}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 border-2 rounded mr-3 flex items-center justify-center ${
                      store.largeHitTargets ? 'border-accent-primary bg-accent-primary' : 'border-gray-300'
                    }`}>
                      {store.largeHitTargets && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <span className="text-sm text-text-primary">Large hit targets</span>
                  </label>
                  <p className="text-xs text-text-secondary mt-1 ml-8">Increase minimum touch target size to 44px</p>
                </div>
                <div>
                  <label htmlFor="verbosity" className="block text-sm font-medium text-text-primary mb-2">
                    Screen Reader Verbosity
                  </label>
                  <select
                    id="verbosity"
                    value={store.screenReaderVerbosity}
                    onChange={(e) => updateSetting(() => store.setScreenReaderVerbosity(e.target.value as any))}
                    className="w-full p-2 border border-gray-200 rounded-xl focus:outline-none focus:border-accent-primary"
                  >
                    <option value="normal">Normal</option>
                    <option value="detailed">Detailed</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Performance */}
            <div className="bg-secondary rounded-2xl shadow-md p-6" data-testid="settings-performance">
              <h2 className="text-lg font-semibold text-text-primary mb-4">Performance</h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="virtualization" className="block text-sm font-medium text-text-primary mb-2">
                    Virtualization Threshold
                  </label>
                  <input
                    id="virtualization"
                    type="number"
                    min="50"
                    value={store.virtualizationThreshold}
                    onChange={(e) => updateSetting(() => store.setVirtualizationThreshold(Math.max(50, parseInt(e.target.value) || 50)))}
                    className="w-full p-2 border border-gray-200 rounded-xl focus:outline-none focus:border-accent-primary"
                  />
                  <p className="text-xs text-text-secondary mt-1">Enable virtualization when circuit has more than this many gates</p>
                </div>
                <div>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={store.lazyRender}
                      onChange={(e) => updateSetting(() => store.setLazyRender(e.target.checked))}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 border-2 rounded mr-3 flex items-center justify-center ${
                      store.lazyRender ? 'border-accent-primary bg-accent-primary' : 'border-gray-300'
                    }`}>
                      {store.lazyRender && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <span className="text-sm text-text-primary">Lazy render gates</span>
                  </label>
                  <p className="text-xs text-text-secondary mt-1 ml-8">Only render gates when visible (improves performance for large circuits)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
 