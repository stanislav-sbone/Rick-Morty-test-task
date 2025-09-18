import { useState } from 'react';
import { useData } from '../providers';
import { Dropdown } from './Dropdown';
import styled from 'styled-components';

export function Filters() {
  const {
    setStatus,
    setGender,
    setSpecies,
    setName,
    setType,
    setActivePage,
    apiURL,
    setApiURL
  } = useData();

  const [filters, setFilters] = useState({
    status: '',
    gender: '',
    species: '',
    name: '',
    type: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleApply = () => {
    setStatus(filters.status);
    setGender(filters.gender);
    setSpecies(filters.species);
    setName(filters.name);
    setType(filters.type);
    setActivePage(0);
    setApiURL(`${apiURL}?page=1`);
  };

  const handleReset = () => {
    setFilters({
      status: '',
      gender: '',
      species: '',
      name: '',
      type: ''
    });

    setStatus('');
    setGender('');
    setSpecies('');
    setName('');
    setType('');
    setActivePage(0);
    setApiURL(`${apiURL}?page=1`);
  };

  return (
    <FilterContainer>
      <Dropdown
        label="Status"
        name="status"
        value={filters.status}
        onChange={handleChange}
        options={[
          { value: 'alive', label: 'Alive' },
          { value: 'dead', label: 'Dead' },
          { value: 'unknown', label: 'Unknown' }
        ]}
      />

      <Dropdown
        label="Gender"
        name="gender"
        value={filters.gender}
        onChange={handleChange}
        options={[
          { value: 'male', label: 'Male' },
          { value: 'female', label: 'Female' },
          { value: 'genderless', label: 'Genderless' },
          { value: 'unknown', label: 'Unknown' }
        ]}
      />

      <Dropdown
        label="Species"
        name="species"
        value={filters.species}
        onChange={handleChange}
        options={[
          { value: 'human', label: 'Human' },
          { value: 'alien', label: 'Alien' },
          { value: 'animal', label: 'Animal' },
          { value: 'robot', label: 'Robot' },
          { value: 'humanoid', label: 'Humanoid' },
          { value: 'poopybutthole', label: 'Poopybutthole' },
          { value: 'cronenberg', label: 'Cronenberg' },
          { value: 'disease', label: 'Disease' },
          { value: 'unknown', label: 'Unknown' },
          { value: 'mythological creature', label: 'Mythological Creature' }
        ]}
      />

      <StyledInput
        type="text"
        name="name"
        placeholder="Name"
        autoComplete="off"
        value={filters.name}
        onChange={handleChange}
      />

      <StyledInput
        type="text"
        name="type"
        placeholder="Type"
        autoComplete="off"
        value={filters.type}
        onChange={handleChange}
      />

      <ButtonContainer>
        <ApplyButton onClick={handleApply}>Apply</ApplyButton>
        <ResetButton onClick={handleReset}>Reset</ResetButton>
      </ButtonContainer>
    </FilterContainer>
  );
}

const FilterContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
`;

const Input = styled.input`
  outline: none;
  border: none;
`;

const StyledInput = styled(Input)`
  padding: 0 10px;
  width: 180px;
  max-width: 180px;
  height: 40px;
  max-height: 40px;
  border: 1px solid #83bf46;
  border-radius: 8px;
  background-color: #263750;
  font-size: 16px;
  color: #f5f5f5;
  text-overflow: ellipsis;
  transition: background-color 0.25s ease-in-out;

  :hover,
  :focus {
    background-color: #334466;
  }

  ::placeholder {
    color: #b3b3b3;
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: space-between;
`;

const Button = styled.button`
  background-color: transparent;
  outline: none;
  border: none;
  cursor: pointer;
  border-radius: 8px;
  padding: 12px 20.5px;
  width: 85px;
  height: 40px;
  font-size: 16px;
`;

const ApplyButton = styled(Button)`
  color: #83bf46;
  border: 1px solid #83bf46;
  transition: all 0.35s ease-in-out;

  :hover {
    color: white;
    background-color: #83bf46;
  }
`;

const ResetButton = styled(Button)`
  color: #ff5152;
  border: 1px solid #ff5152;
  transition: all 0.35s ease-in-out;

  :hover {
    color: white;
    background-color: #ff5152;
  }
`;
