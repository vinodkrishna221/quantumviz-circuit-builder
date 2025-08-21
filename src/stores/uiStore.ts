import  { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Theme } from '../types/circuit'

export type GridDensity = 'compact' | 'standard' | 'comfortable'
export type ColorScheme = 'vibrant' | 'mono'
export type ScreenReaderVerbosity = 'normal' | 'detailed'

interface UIState {
  theme: Theme
  reduceMotion: boolean
  defaultQubits: number
  defaultTimesteps: number
  gridDensity: GridDensity
  gateColorScheme: ColorScheme
  keyboardTooltips: boolean
  largeHitTargets: boolean
  screenReaderVerbosity: ScreenReaderVerbosity
  virtualizationThreshold: number
  lazyRender: boolean
  leftPanelWidth: number
  rightPanelWidth: number
  zoom: number
  gridSize: number
  setTheme: (theme: Theme) => void
  setReduceMotion: (reduce: boolean) => void
  setDefaultQubits: (qubits: number) => void
  setDefaultTimesteps: (timesteps: number) => void
  setGridDensity: (density: GridDensity) => void
  setGateColorScheme: (scheme: ColorScheme) => void
  setKeyboardTooltips: (enabled: boolean) => void
  setLargeHitTargets: (enabled: boolean) => void
  setScreenReaderVerbosity: (verbosity: ScreenReaderVerbosity) => void
  setVirtualizationThreshold: (threshold: number) => void
  setLazyRender: (enabled: boolean) => void
  setLeftPanelWidth: (width: number) => void
  setRightPanelWidth: (width: number) => void
  setZoom: (zoom: number) => void
  setGridSize: (size: number) => void
  resetToDefaults: () => void
}

const defaultState = {
  theme: 'light' as Theme,
  reduceMotion: false,
  defaultQubits: 3,
  defaultTimesteps: 16,
  gridDensity: 'standard' as GridDensity,
  gateColorScheme: 'vibrant' as ColorScheme,
  keyboardTooltips: true,
  largeHitTargets: false,
  screenReaderVerbosity: 'normal' as ScreenReaderVerbosity,
  virtualizationThreshold: 150,
  lazyRender: true,
  leftPanelWidth: 280,
  rightPanelWidth: 320,
  zoom: 1,
  gridSize: 8,
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      ...defaultState,
      setTheme: (theme) => set({ theme }),
      setReduceMotion: (reduceMotion) => set({ reduceMotion }),
      setDefaultQubits: (defaultQubits) => set({ defaultQubits }),
      setDefaultTimesteps: (defaultTimesteps) => set({ defaultTimesteps }),
      setGridDensity: (gridDensity) => set({ gridDensity }),
      setGateColorScheme: (gateColorScheme) => set({ gateColorScheme }),
      setKeyboardTooltips: (keyboardTooltips) => set({ keyboardTooltips }),
      setLargeHitTargets: (largeHitTargets) => set({ largeHitTargets }),
      setScreenReaderVerbosity: (screenReaderVerbosity) => set({ screenReaderVerbosity }),
      setVirtualizationThreshold: (virtualizationThreshold) => set({ virtualizationThreshold }),
      setLazyRender: (lazyRender) => set({ lazyRender }),
      setLeftPanelWidth: (leftPanelWidth) => set({ leftPanelWidth }),
      setRightPanelWidth: (rightPanelWidth) => set({ rightPanelWidth }),
      setZoom: (zoom) => set({ zoom }),
      setGridSize: (gridSize) => set({ gridSize }),
      resetToDefaults: () => set(defaultState),
    }),
    {
      name: 'ui-store',
    }
  )
)
 