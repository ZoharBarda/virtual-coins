import styled from 'styled-components';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleSelectedCoin, removeSelectedCoin } from '../store/cryptoSlice';
import type { RootState } from '../store/store';
import { Button, ModalContent } from '../styles/styles';

const DialogOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
`;

const DialogBox = styled(ModalContent)`
  max-width: 400px;
`;

const DialogTitle = styled.h2`
  margin-top: 0;
  color: #667eea;
`;

const DialogMessage = styled.p`
  color: #ccc;
  margin-bottom: 20px;
`;

const CoinOption = styled.label`
  display: flex;
  align-items: center;
  padding: 10px;
  margin: 10px 0;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }

  input {
    margin-right: 10px;
    cursor: pointer;
  }
`;

const DialogActions = styled.div`
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 20px;
`;

const SecondaryButton = styled(Button)`
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
`;

interface SelectCoinModalProps {
  isOpen: boolean;
  onClose: () => void;
  pendingCoinId: string;
}

const SelectCoinModal: React.FC<SelectCoinModalProps> = ({ isOpen, onClose, pendingCoinId }) => {
  const dispatch = useDispatch();
  const selectedCoins = useSelector((state: RootState) => state.crypto.selectedCoins);
  const coins = useSelector((state: RootState) => state.crypto.coins);
  const [coinToRemove, setCoinToRemove] = useState<string | null>(null);

  if (!isOpen) return null;

  const selectedCoinDetails = coins.filter(coin => selectedCoins.includes(coin.id));

  const handleRemoveAndSelect = () => {
    if (coinToRemove) {
      dispatch(removeSelectedCoin(coinToRemove));
      dispatch(toggleSelectedCoin(pendingCoinId));
      onClose();
    }
  };

  return (
    <DialogOverlay onClick={(e) => {
      if (e.target === e.currentTarget) {
        // Do nothing - prevent closing
      }
    }}>
      <DialogBox>
        <DialogTitle>⚠️ Max Coins Reached</DialogTitle>
        <DialogMessage>
          You can only select up to 5 coins. Remove one to add this coin:
        </DialogMessage>

        <div>
          {selectedCoinDetails.map(coin => (
            <CoinOption key={coin.id}>
              <input
                type="radio"
                name="coinToRemove"
                value={coin.id}
                checked={coinToRemove === coin.id}
                onChange={(e) => setCoinToRemove(e.target.value)}
              />
              <span>{coin.name} ({coin.symbol.toUpperCase()})</span>
            </CoinOption>
          ))}
        </div>

        <DialogActions>
          <SecondaryButton onClick={onClose}>Cancel</SecondaryButton>
          <Button
            onClick={handleRemoveAndSelect}
            disabled={!coinToRemove}
            style={{ opacity: !coinToRemove ? 0.5 : 1 }}
          >
            Replace & Add
          </Button>
        </DialogActions>
      </DialogBox>
    </DialogOverlay>
  );
};

export default SelectCoinModal;
