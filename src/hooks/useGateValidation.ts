export  const useGateValidation = () => {
  const validateParameter = (gateType: string, key: string, value: number) => {
    if (isNaN(value)) return 'Value must be a number'
    
    const twoPI = 2 * Math.PI
    
    switch (gateType) {
      case 'Rz':
      case 'Ry':
      case 'P':
        if (key === 'theta' || key === 'phi') {
          if (value < -twoPI || value > twoPI) {
            return `Value must be between -2π and 2π`
          }
        }
        break
    }
    
    return null
  }

  const clampParameter = (gateType: string, key: string, value: number) => {
    const twoPI = 2 * Math.PI
    
    switch (gateType) {
      case 'Rz':
      case 'Ry':
      case 'P':
        if (key === 'theta' || key === 'phi') {
          return Math.max(-twoPI, Math.min(twoPI, value))
        }
        break
    }
    
    return value
  }

  const getParameterLabel = (gateType: string, key: string) => {
    switch (gateType) {
      case 'Rz':
      case 'Ry':
        return key === 'theta' ? 'Rotation angle (θ)' : key
      case 'P':
        return key === 'phi' ? 'Phase angle (φ)' : key
      default:
        return key
    }
  }

  const hasParameters = (gateType: string) => {
    return ['Rz', 'Ry', 'P'].includes(gateType)
  }

  return {
    validateParameter,
    clampParameter,
    getParameterLabel,
    hasParameters
  }
}
 