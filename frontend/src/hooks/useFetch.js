import { useEffect, useState } from 'react';
import { api } from '../api/client';

export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    api
      .get(url)
      .then((response) => mounted && setData(response.data))
      .catch((err) => mounted && setError(err.response?.data?.message || 'Something went wrong'))
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, [url]);

  return { data, loading, error };
};
