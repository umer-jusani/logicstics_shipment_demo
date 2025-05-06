import { Stack, TextField } from '@mui/material'
import { useChatContext } from './ChatContext'

// SearchBox Component
const SearchBox = () => {
  const { setSearch } = useChatContext()
  const SearchStyles = {
    inputContainer: {
      backgroundColor: 'background.default',
      borderRadius: '100px',
      px: 3,
      border: '1px solid #DEDEDE',
      boxSizing: 'border-box',
    },
    icon: {
      color: 'secondary.main',
    },
  }

  return (
    <Stack
      direction="row"
      alignItems="center"
      width={1}
      sx={SearchStyles.inputContainer}
    >
      <TextField
        placeholder="Search"
        onChange={(e) => setSearch(e.target.value)}
        sx={{ flexGrow: 1, '& fieldset': { border: 'none' } }}
      />
    </Stack>
  )
}

export default SearchBox
