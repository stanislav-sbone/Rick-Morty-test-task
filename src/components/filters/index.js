import { useCallback, useState } from 'react';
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

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value
    }));
  }, []);

  const handleApply = useCallback(() => {
    setStatus(filters.status);
    setGender(filters.gender);
    setSpecies(filters.species);
    setName(filters.name);
    setType(filters.type);
    setActivePage(0);
    setApiURL(`${apiURL}?page=1`);
  }, [
    apiURL,
    filters.gender,
    filters.name,
    filters.species,
    filters.status,
    filters.type,
    setActivePage,
    setApiURL,
    setGender,
    setName,
    setSpecies,
    setStatus,
    setType
  ]);

  const handleReset = useCallback(() => {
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
  }, [
    apiURL,
    setActivePage,
    setApiURL,
    setGender,
    setName,
    setSpecies,
    setStatus,
    setType
  ]);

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

  @media (max-width: 950px) {
    gap: 15px;
  }

  @media (max-width: 530px) {
    grid-template-columns: repeat(1, 1fr);
  }
`;

const Input = styled.input`
  outline: none;
  border: none;
`;

const StyledInput = styled(Input)`
  padding: 0 10px;
  width: 180px;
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

  @media (max-width: 950px) {
    width: 150px;
  }

  @media (max-width: 530px) {
    width: 240px;
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: space-between;

  @media (max-width: 530px) {
    flex-direction: column;
    gap: 15px;
  }
`;

const Button = styled.button`
  background-color: transparent;
  outline: none;
  border: none;
  cursor: pointer;
  border-radius: 8px;
  width: 85px;
  height: 40px;
  font-size: 16px;

  @media (max-width: 950px) {
    width: 70px;
  }

  @media (max-width: 530px) {
    width: 240px;
  }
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
