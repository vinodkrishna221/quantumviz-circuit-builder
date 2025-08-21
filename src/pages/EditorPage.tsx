import  React, { useState, useEffect } from 'react'
import { DndContext, DragEndEvent } from '@dnd-kit/core' 
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels'
import { useCircuitStore } from '../stores/circuitStore'
import AppLayout from '../components/layout/AppLayout'
import AppToolbar from '../components/layout/AppToolbar'
import GatePalette from '../components/editor/GatePalette'
import CircuitGrid from '../components/editor/CircuitGrid'
import PropertyPanel from '../components/editor/PropertyPanel'
import  ImportModal from '../components/editor/ImportModal'
import ExportModal from '../components/editor/ExportModal'
import GateParameterPanel from '../components/editor/GateParameterPanel'
import type { Circuit } from '../types/circuit' 

export  default function EditorPage() {
  const [importModalOpen, setImportModalOpen] = useState(false)
  const [exportModalOpen, setExportModalOpen] = useState(false)
  const [parameterPanelOpen, setParameterPanelOpen] = useState(false) 
  const { 
    currentCircuit, 
    setCurrentCircuit, 
    qubits, 
    timesteps, 
    addGate, 
    setQubits 
  } = useCircuitStore()

  useEffect(() => {
    if (!currentCircuit) {
      const newCircuit: Circuit = {
        id: `circuit-${Date.now()}`,
        name: 'New Circuit',
        qubits,
        timesteps,
        gates: [],
        createdAt: new Date(),
        updatedAt: new Date()
      }
      setCurrentCircuit(newCircuit)
    }
  }, [currentCircuit, setCurrentCircuit, qubits, timesteps])

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    
    if (!over) return

    const gateType = active.id as string
    const cellData = over.data.current as { qubit: number; timestep: number }

    if (cellData) {
           const hasParams = ['Rz', 'Ry', 'P'].includes(gateType)
      addGate({
        type: gateType as any,
        position: { qubit: cellData.qubit, timestep: cellData.timestep },
        targets: [cellData.qubit],
        parameters: hasParams ? { theta: Math.PI / 2 } : undefined
      }) 
    }
  }

  const handleImport = (data: string) => {
    try {
      const importedCircuit = JSON.parse(data) as Circuit
      setCurrentCircuit(importedCircuit)
      setQubits(importedCircuit.qubits)
    } catch (error) {
      console.error('Failed to import circuit:', error)
    }
  }

  const toolbar = (
    <AppToolbar 
      onImport={() => setImportModalOpen(true)}
      onExport={() => setExportModalOpen(true)}
    />
  )

  return (
    <AppLayout toolbar={toolbar}>
           <div className="flex-1 flex relative" data-testid="page-editor">
        <DndContext onDragEnd={handleDragEnd}> 
          <PanelGroup direction="horizontal">
            <Panel defaultSize={20} minSize={15}>
              <div className="h-full bg-secondary border-r border-border" data-testid="panel-left">
                <GatePalette />
              </div>
            </Panel>
            
            <PanelResizeHandle className="w-2 bg-border hover:bg-gray-300 transition-colors" />
            
            <Panel defaultSize={60} minSize={40}>
                           <div className="h-full bg-primary relative" data-testid="panel-center">
                <div className="absolute inset-4 bg-secondary rounded-2xl shadow-custom overflow-hidden">
                  {currentCircuit ? (
                    <CircuitGrid onGateSelect={() => setParameterPanelOpen(true)} />
                  ) : ( 
                    <div className="h-full flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-gray-100 rounded-xl mx-auto mb-4 flex items-center justify-center">
                          <span className="text-2xl">⚛️</span>
                        </div>
                        <h2 className="text-lg font-semibold text-text-primary mb-2">Circuit Canvas</h2>
                        <p className="text-text-secondary text-sm">Drag gates from the palette to build your circuit</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Panel>
            
            <PanelResizeHandle className="w-2 bg-border hover:bg-gray-300 transition-colors" />
            
            <Panel defaultSize={20} minSize={15}>
              <div className="h-full bg-secondary border-l border-border" data-testid="panel-right">
                <PropertyPanel />
              </div>
            </Panel>
          </PanelGroup>
        </DndContext>
      </div>

      <ImportModal
        isOpen={importModalOpen}
        onClose={() => setImportModalOpen(false)}
        onImport={handleImport}
      />

           <ExportModal
        isOpen={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
        circuit={currentCircuit}
      />

      <GateParameterPanel
        isOpen={parameterPanelOpen}
        onClose={() => setParameterPanelOpen(false)}
      />
    </AppLayout>
  )
} 
 