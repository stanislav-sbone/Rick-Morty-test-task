import { useCallback, useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { ReactComponent as CrossIcon } from '../../assets/cross-button.svg';
import { ReactComponent as ChevronDown } from '../../assets/chevron_down.svg';

export function Dropdown({ label, name, value, options, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSelect = useCallback(
    (val) => {
      onChange({ target: { name, value: val } });
      setOpen(false);
    },
    [name, onChange]
  );

  const handleToggle = useCallback(() => setOpen((prev) => !prev), []);

  const handleClear = useCallback(
    (e) => {
      e.stopPropagation();
      handleSelect('');
    },
    [handleSelect]
  );

  const handleOptionClick = useCallback(
    (e) => {
      const target = e.target.closest('li[data-value]');
      if (!target) return;
      handleSelect(target.getAttribute('data-value'));
    },
    [handleSelect]
  );

  return (
    <DropdownContainer ref={ref}>
      <DropdownLabel
        onClick={handleToggle}
        isDefault={value === ''}
        isOpen={open}
      >
        <DropdownName>{value || label}</DropdownName>
        {value !== '' && !open ? (
          <ClearButton onClick={handleClear} />
        ) : (
          <DropdownChevron isOpen={open} />
        )}
      </DropdownLabel>

      <Options isOpen={open}>
        {options.map((option) => (
          <Option
            key={option.value}
            data-value={option.value}
            onClick={handleOptionClick}
            selected={value === option.value}
          >
            {option.label}
          </Option>
        ))}
      </Options>
    </DropdownContainer>
  );
}

const DropdownContainer = styled.div`
  position: relative;
`;

const DropdownLabel = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 10px;
  width: 180px;
  height: 40px;
  max-height: 40px;
  border: 1px solid #83bf46;
  border-radius: 8px;
  cursor: pointer;
  background-color: ${({ isOpen }) => (isOpen ? '#334466' : '#263750')};
  color: ${({ isDefault }) => (isDefault ? '#b3b3b3' : 'white')};

  transition: background-color 0.25s ease-in-out;

  :hover,
  :active {
    background-color: #334466;
  }

  @media (max-width: 950px) {
    width: 150px;
  }

  @media (max-width: 530px) {
    width: 240px;
  }
`;

const DropdownName = styled.span`
  text-transform: capitalize;
`;

const DropdownChevron = styled(ChevronDown).withConfig({
  shouldForwardProp: (prop) => prop !== 'isOpen'
})`
  transition: transform 0.25s ease-in-out;
  transform-origin: center;
  transform: ${({ isOpen }) => (isOpen ? 'rotate(180deg)' : 'rotate(0deg)')};
`;

const ClearButton = styled(CrossIcon)`
  cursor: pointer;
  transition: filter 0.25s ease-in-out;

  :hover {
    filter: invert(40%) sepia(46%) saturate(521%) hue-rotate(47deg)
      brightness(93%) contrast(91%);
  }
`;

const Options = styled.ul`
  position: absolute;
  top: 43px;
  left: 0;
  margin: 0;
  list-style: none;
  background: white;
  border: 1px solid #ccc;
  border-radius: 8px;
  width: 100%;
  z-index: 10;
  box-shadow: 0px 2px 8px 0px rgba(0, 0, 0, 0.1);
  max-height: 160px;
  overflow-y: auto;
  scrollbar-width: thin;
  transform-origin: top;
  transition: all 0.2s;
  opacity: ${({ isOpen }) => (isOpen ? '1' : '0')};
  transform: scaleY(${({ isOpen }) => (isOpen ? '1' : '0')});
  pointer-events: ${({ isOpen }) => (isOpen ? 'auto' : 'none')};

  @media (max-width: 950px) {
    width: 150px;
  }

  @media (max-width: 530px) {
    width: 240px;
  }
`;

const Option = styled.li`
  color: #1e1e1e;
  height: 30px;
  padding: 6px 12px;
  cursor: pointer;
  font-weight: ${({ selected }) => (selected ? 'bold' : '100')};
  transition: background-color 0.25s ease-in-out;

  :hover {
    background-color: #83bf4633;
  }
`;
