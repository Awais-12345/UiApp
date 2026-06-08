'use client'
import { styled } from '@mui/material/styles'
import Switch from '@mui/material/Switch'
import Typography from '@mui/material/Typography'

const AntSwitch = styled(Switch)(({ theme }) => ({
  width: 28,
  height: 16,
  padding: 0,
  display: 'flex',
  '&:active': {
    '& .MuiSwitch-thumb': {
      width: 15,
    },
    '& .MuiSwitch-switchBase.Mui-checked': {
      transform: 'translateX(9px)',
    },
  },
  '& .MuiSwitch-switchBase': {
    padding: 2,
    '&.Mui-checked': {
      transform: 'translateX(12px)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        opacity: 1,
      },
    },
  },
  '& .MuiSwitch-thumb': {
    boxShadow: '0 2px 4px 0 rgb(0 35 11 / 20%)',
    width: 12,
    height: 12,
    borderRadius: 6,
    transition: theme.transitions.create(['width'], {
      duration: 200,
    }),
  },
  '& .MuiSwitch-track': {
    borderRadius: 8,
    opacity: 1,
    backgroundColor: '#B7B7B7', 
    boxSizing: 'border-box',
  },
}))

const Switcher = () => {
  return (
    <div className="flex items-center space-x-2">
      {/* English */}
      <Typography className="text-[#303030] font-manrope font-semibold text-[16px] leading-[30px]">
        English
      </Typography>

      {/* Switch (default off with #B7B7B7 color) */}
      <AntSwitch inputProps={{ 'aria-label': 'language switch' }} />

      {/* Español */}
      <Typography className="text-[#7D8978] font-manrope font-semibold text-[16px] leading-[30px]">
        Español
      </Typography>
    </div>
  )
}

export { Switcher }
