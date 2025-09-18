import axios from 'axios';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';

const API_URL = 'https://rickandmortyapi.com/api/character/';

export function DataProvider({ children }) {
  const [activePage, setActivePage] = useState(0);
  const [characters, setCharacters] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [isError, setIsError] = useState(false);
  const [info, setInfo] = useState({});
  const [apiURL, setApiURL] = useState(API_URL);

  const [status, setStatus] = useState('');
  const [gender, setGender] = useState('');
  const [species, setSpecies] = useState('');
  const [name, setName] = useState('');
  const [type, setType] = useState('');

  const buildURL = useCallback(
    (url) => {
      const URLwithParams = new URL(url);
      if (status) URLwithParams.searchParams.set('status', status);
      if (gender) URLwithParams.searchParams.set('gender', gender);
      if (species) URLwithParams.searchParams.set('species', species);
      if (name) URLwithParams.searchParams.set('name', name);
      if (type) URLwithParams.searchParams.set('type', type);

      return URLwithParams;
    },
    [gender, species, status, name, type]
  );

  const fetchData = useCallback(
    async (url) => {
      setIsFetching(true);
      setIsError(false);

      const URLwithParams = buildURL(url);

      axios
        .get(URLwithParams)
        .then(({ data }) => {
          setIsFetching(false);
          setCharacters(data.results);
          setInfo(data.info);
        })
        .catch((e) => {
          setIsFetching(false);
          setIsError(true);
          console.error(e);
        });
    },
    [buildURL]
  );

  useEffect(() => {
    fetchData(apiURL);
  }, [apiURL, fetchData]);

  const dataValue = useMemo(
    () => ({
      activePage,
      setActivePage,
      apiURL,
      setApiURL,
      characters,
      fetchData,
      isFetching,
      isError,
      info,
      setStatus,
      setGender,
      setSpecies,
      setName,
      setType
    }),
    [activePage, apiURL, characters, isFetching, isError, info, fetchData]
  );

  return (
    <DataContext.Provider value={dataValue}>{children}</DataContext.Provider>
  );
}

const DataContext = createContext({});

export const useData = () => useContext(DataContext);
