import { Box, Button, Container, TextField, Typography, Select, MenuItem, FormControl, InputLabel, Stack } from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Timer from '../components/Timer';

const BrainDumpPage = () => {
  const [text, setText] = useState('');
  const [duration, setDuration] = useState(2);
  const [timerState, setTimerState] = useState<'idle' | 'running' | 'paused'>('idle');
  const [timerKey, setTimerKey] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (timerState === 'running') {
      inputRef.current?.focus();
    }
  }, [timerState]);

  const handleDurationChange = (event: SelectChangeEvent<number>) => {
    setDuration(event.target.value as number);
  };

  const handleStart = () => {
    setTimerState('running');
  };

  const handlePause = () => {
    setTimerState('paused');
  };

  const handleResume = () => {
    setTimerState('running');
  };

  const handleReset = () => {
    setTimerState('idle');
    setText('');
    setTimerKey(prevKey => prevKey + 1);
  };

  const handleFinish = () => {
    setTimerState('idle');
    navigate('/canvas', { state: { text } });
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Мозговой штурм
        </Typography>

        {timerState === 'idle' && (
          <FormControl sx={{ m: 1, minWidth: 120 }}>
            <InputLabel>Время</InputLabel>
            <Select value={duration} label="Время" onChange={handleDurationChange}>
              <MenuItem value={1}>1 минута</MenuItem>
              <MenuItem value={2}>2 минуты</MenuItem>
              <MenuItem value={5}>5 минут</MenuItem>
              <MenuItem value={10}>10 минут</MenuItem>
            </Select>
          </FormControl>
        )}

        {timerState === 'running' || timerState === 'paused' ? (
          <Timer key={timerKey} initialMinutes={duration} onComplete={handleFinish} isPaused={timerState === 'paused'} />
        ) : null}

        <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 2, mb: 2 }}>
          {timerState === 'idle' && <Button variant="contained" onClick={handleStart}>Начать</Button>}
          {timerState === 'running' && <Button variant="outlined" onClick={handlePause}>Пауза</Button>}
          {timerState === 'paused' && <Button variant="outlined" onClick={handleResume}>Продолжить</Button>}
          {timerState !== 'idle' && <Button variant="contained" color="secondary" onClick={handleFinish}>Завершить</Button>}
          {timerState === 'paused' && <Button variant="text" color="warning" onClick={handleReset}>Сбросить</Button>}
        </Stack>

        <TextField
          inputRef={inputRef}
          placeholder="Выгружайте все свои мысли сюда..."
          multiline
          rows={15}
          fullWidth
          variant="outlined"
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={timerState !== 'running'}
          sx={{
            maxWidth: '700px',
            mx: 'auto',
            '& .MuiInputBase-root': {
              borderRadius: '12px',
              fontSize: '1.1rem',
              lineHeight: 1.6,
            }
          }}
        />
      </Box>
    </Container>
  );
};

export default BrainDumpPage;
