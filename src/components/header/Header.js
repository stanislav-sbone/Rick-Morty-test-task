import styled from 'styled-components';
import { Logo } from './Logo';
import { Filter } from '../filter';

export function Header() {
  return (
    <HeaderContainer>
      <Logo />
      <Filter />
    </HeaderContainer>
  );
}

const HeaderContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 100px;

  @media (min-width: 1520px) {
    gap: 355px;
  }

  @media (max-width: 950px) {
    flex-direction: column;
    gap: 30px;
  }
`;
