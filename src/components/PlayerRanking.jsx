import Icon from './Icon.jsx';
import { useEffect, useState } from 'react';
import { getPlayerRanking } from '../services/playerService.js';
import { teamBackendConfigured } from '../services/teamService.js';

export default function PlayerRanking({ cases, difficulties, t }) {
  const [caseId, setCaseId] = useState('');
  const [level, setLevel] = useState('');
  const [rows, setRows] = useState([]);
  const [status, setStatus] = useState('loading');
  useEffect(() => {
    if (!teamBackendConfigured) {
      setStatus('unavailable');
      return undefined;
    }
    let active = true;
    setStatus('loading');
    void getPlayerRanking(caseId || null, level || null)
      .then((data) => {
        if (active) {
          setRows(data || []);
          setStatus('ready');
        }
      })
      .catch(() => {
        if (active) setStatus('error');
      });
    return () => {
      active = false;
    };
  }, [caseId, level]);
  return (
    <div className="player-ranking">
      <div className="ranking-filters">
        <label>
          {t('Дело')}
          <select
            value={caseId}
            onChange={(e) => setCaseId(e.target.value)}
          >
            <option value="">{t('Все дела')}</option>
            {cases.map((item) => (
              <option
                key={item.id}
                value={item.id}
              >
                {t(item.title)}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t('Сложность')}
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
          >
            <option value="">{t('Все сложности')}</option>
            {difficulties.map((item) => (
              <option
                key={item.id}
                value={item.id}
              >
                {t(item.title)}
              </option>
            ))}
          </select>
        </label>
      </div>
      {status === 'loading' && <p>{t('Загрузка…')}</p>}
      {(status === 'error' || status === 'unavailable') && <p>{t('Рейтинг пока недоступен.')}</p>}
      {status === 'ready' && !rows.length && <p>{t('В рейтинге пока нет результатов.')}</p>}
      {status === 'ready' && rows.length > 0 && (
        <div className="stars-history-list">
          {rows.map((row, index) => (
            <div
              className="stars-history-row"
              key={index}
            >
              <div>
                <strong>
                  {index + 1}. {row.nickname}
                </strong>
                <small>
                  {row.seconds} {t('сек.')} · {row.completed} {t('дел')}
                </small>
              </div>
              <b>
                <Icon
                  name="star"
                  size={14}
                />{' '}
                {row.stars}
              </b>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
