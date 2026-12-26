import { useEffect, useMemo, useRef, useState } from 'react';
import { cases as builtInCases, difficulties } from './data/caseCatalog.js';
import { extraTranslations } from './data/cases/extraCases.js';
import { caseFeatures as builtInFeatures } from './data/caseFeatures.js';
import AdminPage from './pages/AdminPage.jsx';
import { playableCase } from './lib/caseDocuments.js';
import { loadPublished } from './services/caseService.js';
import EventTimeline from './features/investigation/EventTimeline.jsx';
import CaseMap, { TreasureMapIcon } from './features/investigation/CaseMap.jsx';
import InvestigationBoard from './features/investigation/InvestigationBoard.jsx';
import HomePage from './pages/HomePage.jsx';
import DifficultyPage from './pages/DifficultyPage.jsx';
import CasesPage from './pages/CasesPage.jsx';
import BriefingPage from './pages/BriefingPage.jsx';
import ScenePage from './pages/ScenePage.jsx';
import AccusationPage from './pages/AccusationPage.jsx';
import TeamSetupPage from './pages/TeamSetupPage.jsx';
import TeamLobbyPage from './pages/TeamLobbyPage.jsx';
import InterviewsPage from './pages/InterviewsPage.jsx';
import EvidencePage from './pages/EvidencePage.jsx';
import ResultPage from './pages/ResultPage.jsx';
import Avatar from './components/Avatar.jsx';
import AdminEntry from './components/AdminEntry.jsx';
import CursorEffect from './components/CursorEffect.jsx';
import WinterEffects, { WinterPullSwitch } from './components/WinterDecorations.jsx';
import UpdatesInbox from './components/UpdatesInbox.jsx';
import Icon from './components/Icon.jsx';
import PlayerAccount, { usePlayerAccount } from './components/PlayerAccount.jsx';
import PlayerRanking from './components/PlayerRanking.jsx';
import {
  finishPlayerAttempt,
  getPlayerResults,
  pausePlayerAttempt,
  startPlayerAttempt,
} from './services/playerService.js';
import {
  castTeamVote,
  createTeamRoom,
  joinTeamRoom,
  leaveTeamRoom,
  openTeamVote,
  resolveTeamVote,
  setTeamPause,
  shareTeamBoard,
  startTeamGame,
  teamBackendConfigured,
  useTeamHint,
  watchTeamRoom,
} from './services/teamService.js';
import { getStringHash, readSavedBoard, readStarResults, save } from './lib/storage.js';
import { useLanguage } from './lib/i18n.js';

function App() {
  const { language, setLanguage, t: baseTranslate } = useLanguage();
  const account = usePlayerAccount();
  const [showAccount, setShowAccount] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const [onlineResults, setOnlineResults] = useState([]);
  const [rankingNotice, setRankingNotice] = useState('');
  const rankedAttempt = useRef(null);
  const rankedRoom = useRef('');
  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const closeOutside = (event) => {
      if (!headerRef.current?.contains(event.target)) setMobileMenuOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [mobileMenuOpen]);
  const attemptStorageKey = (userId, caseId, level) =>
    `dedektiv-ranked-${userId}-${caseId}-${level}`;
  const refreshPlayerResults = async () => {
    const rows = await getPlayerResults();
    setOnlineResults(
      (rows || []).map((row) => ({
        caseId: row.case_id,
        difficulty: row.difficulty,
        stars: row.stars,
        seconds: row.seconds,
        completedAt: row.completed_at,
        teamSize: row.team_size,
        mode: row.team_size > 1 ? 'team' : 'solo',
      })),
    );
  };
  useEffect(() => {
    if (!account.user || !account.nickname) {
      setOnlineResults([]);
      return;
    }
    void refreshPlayerResults().catch((error) => setRankingNotice(error.message));
  }, [account.user?.id, account.nickname]);
  const beginRankedAttempt = (caseId, level, roomCode = null) => {
    const key = `dedektiv-started-${caseId}-${level}`;
    rankedAttempt.current = null;
    setRankingNotice('');
    if (account.user && account.nickname) {
      const storageKey = attemptStorageKey(account.user.id, caseId, level);
      rankedAttempt.current = startPlayerAttempt(caseId, level, roomCode)
        .then((token) => {
          if (token && !roomCode) {
            try {
              localStorage.setItem(storageKey, token);
            } catch {
              /* optional storage */
            }
          }
          return token;
        })
        .catch((error) => {
          setRankingNotice(error.message);
          return null;
        });
    }
    save(key, 'true');
  };
  const [published, setPublished] = useState([]);
  const [preview, setPreview] = useState(null);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('dedektiv-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [largeText, setLargeText] = useState(() => {
    try {
      return localStorage.getItem('dedektiv-large-text') === 'true';
    } catch {
      return false;
    }
  });
  const [winterDecor, setWinterDecor] = useState(() => {
    try {
      return localStorage.getItem('dedektiv-winter-decor') === 'true';
    } catch {
      return false;
    }
  });
  const [screen, setScreen] = useState(() =>
    new URLSearchParams(window.location.search).has('admin') || window.location.hash === '#admin'
      ? 'admin'
      : 'home',
  );
  useEffect(() => setMobileMenuOpen(false), [screen]);
  const [selectedCaseId, setSelectedCaseId] = useState('case-01');
  const [difficulty, setDifficulty] = useState('normal');
  const [playMode, setPlayMode] = useState('solo');
  const [teamIntent, setTeamIntent] = useState('join');
  const [teamNickname, setTeamNickname] = useState(() => {
    try {
      return localStorage.getItem('dedektiv-nickname') || '';
    } catch {
      return '';
    }
  });
  const [teamCodeInput, setTeamCodeInput] = useState('');
  const [teamRoom, setTeamRoom] = useState(null);
  const [teamError, setTeamError] = useState('');
  const [teamBusy, setTeamBusy] = useState(false);
  const [voteSeconds, setVoteSeconds] = useState(60);
  const processedTeamDecisions = useRef(new Set());
  const [selectedPerson, setSelectedPerson] = useState('liza');
  const [activePeopleTab, setActivePeopleTab] = useState('witness');
  const [revealedTopics, setRevealedTopics] = useState({});
  const [selectedTopics, setSelectedTopics] = useState({});
  const [branchChoice, setBranchChoice] = useState(null);
  const [studied, setStudied] = useState([]);
  const [activeEvidence, setActiveEvidence] = useState(null);
  const [showEvidence, setShowEvidence] = useState(false);
  const [showNotebook, setShowNotebook] = useState(false);
  const [showBoard, setShowBoard] = useState(false);
  const [showTimeline, setShowTimeline] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [boardShareBusy, setBoardShareBusy] = useState(false);
  const [boardShareMessage, setBoardShareMessage] = useState('');
  const [showFirstRunNotice, setShowFirstRunNotice] = useState(false);
  const [hideFirstRunNotice, setHideFirstRunNotice] = useState(false);
  const [showStars, setShowStars] = useState(false);
  const [showUpdates, setShowUpdates] = useState(false);
  const [starsView, setStarsView] = useState('personal');
  const [starResults, setStarResults] = useState(readStarResults);
  const [notes, setNotes] = useState('');
  const [savedStatements, setSavedStatements] = useState([]);
  const [hintCount, setHintCount] = useState(0);
  const [lastHint, setLastHint] = useState('');
  const [paused, setPaused] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [accused, setAccused] = useState('');
  const [lastWrongAccused, setLastWrongAccused] = useState('');
  const [reason, setReason] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [accusationError, setAccusationError] = useState('');
  const [outcome, setOutcome] = useState('');
  const [awardedNow, setAwardedNow] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    if (!['scene', 'interviews', 'evidence', 'accusation'].includes(screen)) {
      setLastHint('');
    }
  }, [screen]);

  const refreshPublished = async () => {
    const documents = await loadPublished();
    setPublished(
      documents.filter(
        (doc) =>
          doc?.catalog?.id &&
          Array.isArray(doc?.levels) &&
          doc?.data?.caseVariants &&
          doc?.features?.map,
      ),
    );
  };
  useEffect(() => {
    void refreshPublished().catch((error) =>
      console.warn('Не удалось загрузить опубликованные дела:', error.message),
    );
  }, []);
  const { cases, caseFeatures, translations } = useMemo(() => {
    const documents = preview
      ? [...published.filter((doc) => doc.catalog.id !== preview.catalog.id), preview]
      : published;
    const catalog = new Map(builtInCases.map((item) => [item.id, item]));
    const features = { ...builtInFeatures };
    const translated = { ...extraTranslations };
    for (const doc of documents) {
      try {
        catalog.set(doc.catalog.id, playableCase(doc));
        features[doc.catalog.id] = doc.features;
        Object.assign(translated, doc.translations || {});
      } catch {
        /* Skip malformed documents. */
      }
    }
    return {
      cases: [...catalog.values()].sort((a, b) => Number(a.number) - Number(b.number)),
      caseFeatures: features,
      translations: translated,
    };
  }, [published, preview]);
  const t = (text) =>
    language === 'en' && typeof text === 'string' && translations[text]
      ? translations[text]
      : baseTranslate(text);
  const selectedCase = cases.find((item) => item.id === selectedCaseId) || cases[0];
  const {
    branches,
    caseVariants,
    evidence: allEvidence,
    people,
    reasons,
    suspects,
    witnesses,
  } = selectedCase.data;
  const evidence = allEvidence.filter((item) => !item.levels || item.levels.includes(difficulty));
  const selectedDifficulty = difficulties.find((item) => item.id === difficulty) || difficulties[1];
  const caseVariant = caseVariants[difficulty];
  const currentEvidence = evidence.map((item) => ({ ...item, ...caseVariant.evidence[item.id] }));
  const vote = teamRoom?.room?.shared_state?.vote;
  const teamMembers = teamRoom?.members || [];
  const teamIsLeader = Boolean(teamRoom?.is_leader);
  const teamPaused = Boolean(teamRoom?.room?.shared_state?.paused);
  const activePerson = people.find((person) => person.id === selectedPerson) || witnesses[0];
  const activeClue = currentEvidence.find((item) => item.id === activeEvidence);
  const interviewedWitnesses = witnesses.filter((person) => revealedTopics[person.id]).length;
  const allWitnessesInterviewed = interviewedWitnesses === witnesses.length;
  const allEvidenceStudied = studied.length === evidence.length;
  const boardMaterials = [
    ...currentEvidence
      .filter((item) => studied.includes(item.id))
      .map((item) => ({
        id: `evidence-${item.id}`,
        type: 'Улика',
        title: item.title,
        body:
          difficulty === 'easy'
            ? `${item.details}\n\nНаблюдение: ${item.conclusion}`
            : item.details,
        icon: item.icon,
      })),
    ...people.flatMap((person) =>
      (revealedTopics[person.id] || []).map((topicIndex) => {
        const topic = {
          ...person.topics[topicIndex],
          ...(caseVariant.topics?.[person.id]?.[topicIndex] || {}),
        };
        const branchLead = caseVariant.branchLeads?.[branchChoice];
        if (branchLead?.personId === person.id && branchLead.topicIndex === topicIndex)
          Object.assign(topic, branchLead);
        return {
          id: `testimony-${person.id}-${topicIndex}`,
          type: 'Показание',
          title: `${person.name}: ${topic.title}`,
          body: topic.answer,
          icon: '“',
        };
      }),
    ),
  ];
  const caseInfo = caseFeatures[selectedCaseId];
  const timelineEvents = (caseInfo?.timeline || [])
    .flatMap((entry) => {
      if (entry.source === 'evidence') {
        if (!studied.includes(entry.evidenceId)) return [];
        const item = currentEvidence.find((candidate) => candidate.id === entry.evidenceId);
        return item
          ? [
              {
                id: entry.id,
                time: entry.time,
                title: item.title,
                detail: difficulty === 'easy' ? `${item.details} ${item.conclusion}` : item.details,
                source: `Материал дела · ${item.type}`,
              },
            ]
          : [];
      }
      const person = people.find((item) => item.id === entry.personId);
      if (!person || !(revealedTopics[person.id] || []).includes(entry.topicIndex)) return [];
      let topic = {
        ...person.topics[entry.topicIndex],
        ...(caseVariant.topics?.[person.id]?.[entry.topicIndex] || {}),
      };
      const branchLead = caseVariant.branchLeads?.[branchChoice];
      if (branchLead?.personId === person.id && branchLead.topicIndex === entry.topicIndex)
        topic = { ...topic, ...branchLead };
      return [
        {
          id: entry.id,
          time: entry.time,
          title: topic.title,
          detail: topic.answer,
          source: `Показания · ${person.name}`,
        },
      ];
    })
    .sort((a, b) => a.time.localeCompare(b.time, 'ru'));
  const stars = Math.max(0, 3 - hintCount);
  const visibleStars = account.user ? onlineResults : starResults;
  const totalStars = visibleStars.reduce((total, item) => total + item.stars, 0);
  const caseStars = (caseId, level) =>
    visibleStars.find((item) => item.caseId === caseId && item.difficulty === level)?.stars;
  const timerActive = ['scene', 'interviews', 'evidence', 'accusation'].includes(screen) && !paused;
  const progressScreens = ['scene', 'interviews', 'evidence', 'accusation', 'result'];
  const progressKey = (caseId, level) => `dedektiv-progress-${caseId}-${level}`;

  const readProgress = (key) => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || 'null');
      if (
        saved?.version !== 1 ||
        !cases.some((item) => item.id === saved.caseId) ||
        !difficulties.some((item) => item.id === saved.difficulty) ||
        !progressScreens.includes(saved.screen)
      )
        return null;
      return saved;
    } catch {
      return null;
    }
  };

  const findLatestProgress = () => {
    try {
      return (
        Object.keys(localStorage)
          .filter((key) => key.startsWith('dedektiv-progress-'))
          .map((key) => ({ key, saved: readProgress(key) }))
          .filter((entry) => entry.saved)
          .sort((a, b) => b.saved.savedAt - a.saved.savedAt)[0] || null
      );
    } catch {
      return null;
    }
  };

  useEffect(() => {
    if (!timerActive) return undefined;
    const timer = window.setInterval(() => setSeconds((current) => current + 1), 1000);
    return () => window.clearInterval(timer);
  }, [timerActive]);

  useEffect(() => {
    save('dedektiv-theme', theme);
  }, [theme]);
  useEffect(() => {
    if (preview || playMode !== 'solo' || !progressScreens.includes(screen)) return;
    save(
      progressKey(selectedCaseId, difficulty),
      JSON.stringify({
        version: 1,
        caseId: selectedCaseId,
        difficulty,
        screen,
        savedAt: Date.now(),
        seconds,
        notes,
        savedStatements,
        hintCount,
        lastHint,
        paused,
        branchChoice,
        studied,
        revealedTopics,
        selectedTopics,
        selectedPerson,
        activePeopleTab,
        attempts,
        accused,
        reason,
        accusationError,
        outcome,
        showSolution,
      }),
    );
  }, [
    preview,
    playMode,
    screen,
    selectedCaseId,
    difficulty,
    seconds,
    notes,
    savedStatements,
    hintCount,
    lastHint,
    paused,
    branchChoice,
    studied,
    revealedTopics,
    selectedTopics,
    selectedPerson,
    activePeopleTab,
    attempts,
    accused,
    reason,
    accusationError,
    outcome,
    showSolution,
  ]);

  const formattedTime = useMemo(() => {
    const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');
    return `${mins}:${secs}`;
  }, [seconds]);

  const resumeProgress = () => {
    const entry = findLatestProgress();
    if (!entry) return;
    const saved = entry.saved;
    if (account.user) {
      try {
        const storageKey = attemptStorageKey(account.user.id, saved.caseId, saved.difficulty);
        const token = localStorage.getItem(storageKey) || sessionStorage.getItem(storageKey);
        if (token) {
          localStorage.setItem(storageKey, token);
          rankedAttempt.current = Promise.resolve(token);
        } else {
          rankedAttempt.current = startPlayerAttempt(saved.caseId, saved.difficulty)
            .then((resumedToken) => {
              if (resumedToken) localStorage.setItem(storageKey, resumedToken);
              return resumedToken;
            })
            .catch((error) => {
              setRankingNotice(error.message);
              return null;
            });
        }
      } catch {
        rankedAttempt.current = null;
      }
    }
    setSelectedCaseId(saved.caseId);
    setDifficulty(saved.difficulty);
    setPlayMode('solo');
    setTeamRoom(null);
    setSeconds(Number.isFinite(saved.seconds) ? saved.seconds : 0);
    setNotes((saved.notes || '').replace(/:\s*undefined\b/g, '').replace(/\s+\n/g, '\n'));
    setSavedStatements(Array.isArray(saved.savedStatements) ? saved.savedStatements : []);
    setHintCount(Number.isFinite(saved.hintCount) ? saved.hintCount : 0);
    setLastHint(saved.lastHint || '');
    setPaused(Boolean(saved.paused));
    setBranchChoice(saved.branchChoice || null);
    setStudied(Array.isArray(saved.studied) ? saved.studied : []);
    setRevealedTopics(
      saved.revealedTopics && typeof saved.revealedTopics === 'object' ? saved.revealedTopics : {},
    );
    setSelectedTopics(
      saved.selectedTopics && typeof saved.selectedTopics === 'object' ? saved.selectedTopics : {},
    );
    setSelectedPerson(saved.selectedPerson || '');
    setActivePeopleTab(saved.activePeopleTab || 'witness');
    setAttempts(Number.isFinite(saved.attempts) ? saved.attempts : 0);
    setAccused(saved.accused || '');
    setReason(saved.reason || '');
    setAccusationError(saved.accusationError || '');
    setOutcome(saved.outcome || '');
    setShowSolution(Boolean(saved.showSolution));
    setScreen(saved.screen);
  };

  const clearProgress = (caseId = selectedCaseId, level = difficulty) => {
    if (preview) return;
    try {
      localStorage.removeItem(progressKey(caseId, level));
    } catch {
      /* local progress is optional */
    }
  };

  const recordSuccessfulCase = () => {
    if (preview) {
      setAwardedNow(false);
      return;
    }
    const attempt = rankedAttempt.current;
    rankedAttempt.current = null;
    if (attempt) {
      void attempt
        .then(async (token) => {
          if (!token) {
            await refreshPlayerResults();
            return;
          }
          await finishPlayerAttempt(token, hintCount);
          if (account.user) {
            try {
              const storageKey = attemptStorageKey(account.user.id, selectedCaseId, difficulty);
              localStorage.removeItem(storageKey);
              sessionStorage.removeItem(storageKey);
            } catch {
              /* optional storage */
            }
          }
          await refreshPlayerResults();
        })
        .catch((error) => setRankingNotice(error.message));
    }
    const entry = {
      caseId: selectedCaseId,
      difficulty,
      stars,
      seconds,
      completedAt: new Date().toISOString(),
      teamSize: playMode === 'team' ? teamMembers.length : 1,
      mode: playMode,
    };
    const alreadyAwarded = starResults.some(
      (item) => item.caseId === entry.caseId && item.difficulty === entry.difficulty,
    );
    setAwardedNow(!alreadyAwarded);
    setStarResults((current) => {
      const existingIndex = current.findIndex(
        (item) => item.caseId === entry.caseId && item.difficulty === entry.difficulty,
      );
      if (existingIndex >= 0) return current;
      const next = [...current, entry];
      save('dedektiv-star-results', JSON.stringify(next));
      return next;
    });
  };

  const beginAttempt = () => {
    setSeconds(0);
    setNotes('');
    setSavedStatements([]);
    if (!preview)
      try {
        localStorage.removeItem(`dedektiv-notes-${selectedCaseId}`);
      } catch {
        /* legacy notebook data is optional */
      }
    setHintCount(0);
    setRevealedTopics({});
    setSelectedTopics({});
    setStudied([]);
    setBranchChoice(null);
    setSelectedPerson(witnesses[0].id);
    setActivePeopleTab('witness');
    setAttempts(0);
    setAccused('');
    setLastWrongAccused('');
    setReason('');
    setAccusationError('');
    setOutcome('');
    setAwardedNow(false);
    setShowSolution(false);
    setLastHint('');
    setPaused(false);
    setScreen('scene');
  };

  const startSoloAttempt = () => {
    setPlayMode('solo');
    if (preview) {
      beginAttempt();
      return;
    }
    if (account.user && !account.nickname.trim()) {
      setShowAccount(true);
      return;
    }
    const levelKey = `dedektiv-started-${selectedCaseId}-${difficulty}`;
    let alreadyStarted = false;
    let noticeHidden = false;
    try {
      alreadyStarted = localStorage.getItem(levelKey) === 'true';
      noticeHidden = localStorage.getItem('dedektiv-hide-first-run-notice') === 'true';
    } catch {
      /* local progress is optional */
    }
    if (!alreadyStarted && !noticeHidden) {
      setHideFirstRunNotice(false);
      setShowFirstRunNotice(true);
      return;
    }
    beginRankedAttempt(selectedCaseId, difficulty);
    clearProgress();
    beginAttempt();
  };

  const confirmFirstRun = () => {
    beginRankedAttempt(selectedCaseId, difficulty);
    if (hideFirstRunNotice) save('dedektiv-hide-first-run-notice', 'true');
    setShowFirstRunNotice(false);
    clearProgress();
    beginAttempt();
  };

  const beginTeamFlow = (intent) => {
    setTeamIntent(intent);
    setTeamError('');
    setScreen('team');
  };

  const createRoom = async () => {
    setTeamBusy(true);
    setTeamError('');
    try {
      const payload = await createTeamRoom(teamNickname, difficulty, selectedCaseId);
      save('dedektiv-nickname', teamNickname.trim());
      setTeamRoom(payload);
      setPlayMode('team');
      setScreen('lobby');
    } catch (error) {
      setTeamError(error.message || 'Не удалось создать комнату.');
    } finally {
      setTeamBusy(false);
    }
  };

  const joinRoom = async () => {
    setTeamBusy(true);
    setTeamError('');
    try {
      const payload = await joinTeamRoom(teamCodeInput, teamNickname);
      save('dedektiv-nickname', teamNickname.trim());
      if (payload.room.case_id && cases.some((item) => item.id === payload.room.case_id)) {
        setSelectedCaseId(payload.room.case_id);
        setNotes('');
      }
      setDifficulty(payload.room.difficulty);
      setTeamRoom(payload);
      setPlayMode('team');
      setScreen('lobby');
    } catch (error) {
      setTeamError(error.message || 'Не удалось вступить в комнату.');
    } finally {
      setTeamBusy(false);
    }
  };

  const leaveRoom = async () => {
    if (teamRoom?.room?.code) {
      try {
        await leaveTeamRoom(teamRoom.room.code);
      } catch {
        /* the room may already be closed */
      }
    }
    setTeamRoom(null);
    setPlayMode('solo');
    setPaused(false);
    setTeamError('');
    setScreen('home');
  };

  const startRoomGame = async () => {
    if (!teamRoom?.room?.code) return;
    setTeamBusy(true);
    setTeamError('');
    try {
      setTeamRoom(await startTeamGame(teamRoom.room.code));
    } catch (error) {
      setTeamError(error.message || 'Не удалось начать дело.');
    } finally {
      setTeamBusy(false);
    }
  };

  const launchVote = async (kind, prompt, options, metadata = {}) => {
    if (!teamRoom?.room?.code) return;
    setTeamError('');
    try {
      await openTeamVote(teamRoom.room.code, crypto.randomUUID(), kind, prompt, options, metadata);
    } catch (error) {
      setTeamError(error.message || 'Голосование уже началось.');
    }
  };

  const submitAccusation = () => {
    if (playMode !== 'team') {
      confirmAccusation();
      return;
    }
    const options = reasons.map((item) => ({
      id: item.id,
      label: `${suspects.find((person) => person.id === item.suspect)?.name}: ${item.text}`,
    }));
    void launchVote('accusation', 'Кого и на каком основании обвинит команда?', options);
  };

  const changeTeamPause = async (nextPaused) => {
    if (playMode !== 'team' || !teamRoom?.room?.code) {
      setPaused(nextPaused);
      const attempt = rankedAttempt.current;
      if (attempt)
        void attempt
          .then((token) => token && pausePlayerAttempt(token, nextPaused))
          .catch((error) => setRankingNotice(error.message));
      return;
    }
    if (!teamIsLeader) return;
    try {
      setTeamRoom(await setTeamPause(teamRoom.room.code, nextPaused));
    } catch (error) {
      setTeamError(error.message || 'Не удалось изменить паузу.');
    }
  };

  const shareInvestigationBoard = async (board) => {
    if (playMode !== 'team' || !teamRoom?.room?.code) return;
    setBoardShareBusy(true);
    setBoardShareMessage('');
    try {
      setTeamRoom(await shareTeamBoard(teamRoom.room.code, board));
      setBoardShareMessage('Доска отправлена участникам команды.');
    } catch (error) {
      setBoardShareMessage(error.message || 'Не удалось отправить доску.');
    } finally {
      setBoardShareBusy(false);
    }
  };

  const takeTeamHint = async () => {
    if (!teamIsLeader || !teamRoom?.room?.code || hintCount >= 3) return;
    try {
      setTeamRoom(await useTeamHint(teamRoom.room.code, caseVariant.hints[hintCount]));
    } catch (error) {
      setTeamError(error.message || 'Не удалось взять подсказку.');
    }
  };

  const restartNoVote = () => {
    if (!vote) return;
    void launchVote(vote.kind, vote.prompt, vote.options, vote.metadata || {});
  };

  useEffect(() => {
    if (!teamRoom?.room?.id || !teamRoom.room.code) return undefined;
    return watchTeamRoom(teamRoom.room.id, teamRoom.room.code, setTeamRoom);
  }, [teamRoom?.room?.id, teamRoom?.room?.code]);

  useEffect(() => {
    const room = teamRoom?.room;
    if (!room) return;
    if (room.status === 'closed') {
      setTeamRoom(null);
      setPlayMode('solo');
      setPaused(false);
      setScreen('home');
      return;
    }
    if (room.difficulty !== difficulty) setDifficulty(room.difficulty);
    if (typeof room.shared_state?.paused === 'boolean') setPaused(room.shared_state.paused);
    const syncedHintCount = Number(room.shared_state?.hint_count || 0);
    if (syncedHintCount > hintCount) {
      setHintCount(syncedHintCount);
      setLastHint(room.shared_state.last_hint || '');
    }
    if (room.status === 'playing' && screen === 'lobby') {
      if (rankedRoom.current !== room.id) {
        rankedRoom.current = room.id;
        beginRankedAttempt(room.case_id, room.difficulty, room.code);
      }
      setPlayMode('team');
      beginAttempt();
    }
  }, [teamRoom?.room, screen]);

  useEffect(() => {
    const voteState = vote;
    if (!teamRoom?.room?.code || voteState?.status !== 'voting' || teamPaused) return undefined;
    const updateVoteClock = () => {
      const left = Math.max(
        0,
        Math.ceil((new Date(voteState.deadline_at).getTime() - Date.now()) / 1000),
      );
      setVoteSeconds(left);
      const submitted = Object.keys(voteState.votes || {}).length;
      if (left === 0 || (teamMembers.length > 0 && submitted >= teamMembers.length)) {
        void resolveTeamVote(teamRoom.room.code, voteState.id).catch(() => {});
      }
    };
    updateVoteClock();
    const interval = window.setInterval(updateVoteClock, 400);
    return () => window.clearInterval(interval);
  }, [
    teamRoom?.room?.code,
    vote?.id,
    vote?.round,
    vote?.status,
    vote?.deadline_at,
    vote?.votes,
    teamMembers.length,
    teamPaused,
  ]);

  useEffect(() => {
    const decisions = teamRoom?.room?.shared_state?.decisions || [];
    for (const decision of decisions) {
      if (processedTeamDecisions.current.has(decision.id)) continue;
      processedTeamDecisions.current.add(decision.id);
      if (decision.kind === 'branch') {
        setBranchChoice(decision.choice);
        const lead = caseVariant.branchLeads?.[decision.choice];
        if (lead) {
          const person = people.find((item) => item.id === lead.personId);
          if (person) {
            setSelectedPerson(person.id);
            setActivePeopleTab(person.kind);
          }
          setRevealedTopics((current) => {
            const existing = current[lead.personId] || [];
            return existing.includes(lead.topicIndex)
              ? current
              : { ...current, [lead.personId]: [...existing, lead.topicIndex] };
          });
        }
      } else if (decision.kind === 'topic') {
        const personId = decision.metadata?.personId;
        const topicIndex = Number(decision.choice.split(':').at(-1));
        const selected = people.find((person) => person.id === personId);
        if (selected) {
          setSelectedPerson(personId);
          setActivePeopleTab(selected.kind);
        }
        setRevealedTopics((current) => {
          const existing = current[personId] || [];
          return existing.includes(topicIndex)
            ? current
            : { ...current, [personId]: [...existing, topicIndex] };
        });
        setSelectedTopics((current) => ({ ...current, [personId]: topicIndex }));
      } else if (decision.kind === 'accusation') {
        const chosen = reasons.find((item) => item.id === decision.choice);
        if (!chosen) continue;
        setAccused(chosen.suspect);
        setReason(chosen.id);
        const correct = chosen.suspect === caseVariant.culprit && chosen.id === caseVariant.reason;
        const nextAttempts = attempts + 1;
        setAttempts(nextAttempts);
        if (correct) {
          recordSuccessfulCase();
          setOutcome('success');
          setScreen('result');
        } else if (nextAttempts >= 2) {
          setOutcome('failure');
          setScreen('result');
        } else {
          setAccusationError(
            'Эта версия пока не подтверждается найденными уликами. Материалы остаются доступны — команда может обсудить их и попробовать снова.',
          );
          setAccused('');
          setReason('');
        }
      }
    }
  }, [teamRoom?.room?.shared_state?.decisions, attempts, caseVariant]);

  const choosePerson = (person) => {
    setSelectedPerson(person.id);
    setActivePeopleTab(person.kind);
    const asked = revealedTopics[person.id] || [];
    if (asked.length && !asked.includes(selectedTopics[person.id]))
      setSelectedTopics((current) => ({ ...current, [person.id]: asked.at(-1) }));
  };

  const selectTopic = (person, topicIndex) => {
    setSelectedPerson(person.id);
    setActivePeopleTab(person.kind);
    setSelectedTopics((current) => ({ ...current, [person.id]: topicIndex }));
  };

  const revealTopic = (person, topicIndex) => {
    const current = revealedTopics[person.id] || [];
    if (!current.includes(topicIndex)) {
      setRevealedTopics((value) => ({
        ...value,
        [person.id]: [...(value[person.id] || []), topicIndex],
      }));
    }
    selectTopic(person, topicIndex);
  };

  const saveStatement = (person, topicIndex) => {
    const id = `testimony-${person.id}-${topicIndex}`;
    if (savedStatements.some((entry) => entry.id === id)) return;
    const topic = {
      ...person.topics[topicIndex],
      ...(caseVariant.topics?.[person.id]?.[topicIndex] || {}),
    };
    const lead = caseVariant.branchLeads?.[branchChoice];
    if (lead?.personId === person.id && lead.topicIndex === topicIndex) Object.assign(topic, lead);
    setSavedStatements((current) =>
      current.some((entry) => entry.id === id)
        ? current
        : [...current, { id, title: `${person.name} · ${topic.title}`, body: topic.answer }],
    );
  };

  const acknowledgeBranch = () => {
    const branch = branches.find((item) => item.id === branchChoice);
    const lead = caseVariant.branchLeads?.[branchChoice];
    if (!branch || !lead) return;
    const person = people.find((item) => item.id === lead.personId);
    const sourceTopic = person?.topics?.[lead.topicIndex];
    const leadTopic = {
      ...sourceTopic,
      ...(caseVariant.topics?.[lead.personId]?.[lead.topicIndex] || {}),
      ...lead,
    };
    const noteLines = [`Первый шаг: ${branch.result} ${branch.detail}`];
    if (lead.title || leadTopic.answer)
      noteLines.push(
        `Начальная зацепка — ${lead.title || sourceTopic?.title || 'Показание'}${leadTopic.answer ? `: ${leadTopic.answer}` : ''}`,
      );
    setNotes((value) => `${value}${value ? '\n\n' : ''}${noteLines.join('\n')}`);
    setSelectedPerson(lead.personId);
    setSelectedTopics((current) => ({ ...current, [lead.personId]: lead.topicIndex }));
    setActivePeopleTab(person?.kind || 'witness');
    setRevealedTopics((current) => {
      const existing = current[lead.personId] || [];
      return existing.includes(lead.topicIndex)
        ? current
        : { ...current, [lead.personId]: [...existing, lead.topicIndex] };
    });
    setScreen('interviews');
  };

  const closeEvidence = (wasStudied) => {
    if (wasStudied && activeEvidence && !studied.includes(activeEvidence)) {
      setStudied([...studied, activeEvidence]);
    }
    setShowEvidence(false);
  };

  const giveHint = () => {
    if (hintCount >= 3) return;
    setLastHint(caseVariant.hints[hintCount]);
    setHintCount(hintCount + 1);
  };

  const confirmAccusation = () => {
    if (!accused || !reason) {
      setAccusationError('Выбери подозреваемого и обоснование версии.');
      return;
    }
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);
    if (accused === caseVariant.culprit && reason === caseVariant.reason) {
      setLastWrongAccused('');
      recordSuccessfulCase();
      setOutcome('success');
      setAccusationError('');
      setScreen('result');
      return;
    }
    setLastWrongAccused(accused === caseVariant.culprit ? '' : accused);
    if (nextAttempts >= 2) {
      setOutcome('failure');
      setAccusationError('');
      setScreen('result');
      return;
    }
    setAccusationError(
      'Эта версия пока не подтверждается найденными уликами. Материалы остаются доступны — проверь их и попробуй ещё раз.',
    );
    setAccused('');
    setReason('');
  };

  const restartAttempt = () => {
    rankedAttempt.current = null;
    if (account.user) {
      try {
        const storageKey = attemptStorageKey(account.user.id, selectedCaseId, difficulty);
        localStorage.removeItem(storageKey);
        sessionStorage.removeItem(storageKey);
      } catch {
        /* optional storage */
      }
    }
    clearProgress();
    beginAttempt();
  };
  const retryEasier = () => {
    const currentIndex = difficulties.findIndex((item) => item.id === difficulty);
    clearProgress();
    if (currentIndex > 0) setDifficulty(difficulties[currentIndex - 1].id);
    setScreen('briefing');
    setPaused(false);
  };
  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  const toggleWinterDecor = () =>
    setWinterDecor((current) => {
      const next = !current;
      try {
        localStorage.setItem('dedektiv-winter-decor', String(next));
      } catch {
        /* Optional preference. */
      }
      return next;
    });

  const header = (light = false) => (
    <header
      ref={headerRef}
      className={`site-header${light ? ' site-header-light' : ''}`}
    >
      <div className="brand-group">
        <button
          className="brand"
          onClick={() =>
            preview
              ? returnToEditor()
              : playMode === 'team' && teamRoom
                ? leaveRoom()
                : setScreen('home')
          }
          aria-label={t('На главную')}
        >
          <span className="brand-mark">
            Д
            {winterDecor && (
              <span
                className="winter-hat"
                aria-hidden="true"
              >
                <span className="winter-hat-crown" />
                <span className="winter-hat-band" />
                <span className="winter-hat-pom" />
              </span>
            )}
          </span>
          <span>
            {t('ДЕДЕКТИВ')}
            <span className="brand-dot">.</span>
            <small>{t('БЮРО НЕРАСКРЫТЫХ ДЕЛ')}</small>
            {winterDecor && (
              <span
                className="brand-snow-trim"
                aria-hidden="true"
              />
            )}
          </span>
        </button>
        <WinterPullSwitch
          enabled={winterDecor}
          onToggle={toggleWinterDecor}
          t={t}
        />
      </div>
      <div className="mobile-header-actions">
        {['scene', 'interviews', 'evidence', 'accusation'].includes(screen) && (
          <span className="mobile-clock">
            <Icon
              name="clock"
              size={14}
            />{' '}
            {formattedTime}
          </span>
        )}
        <button
          className="mobile-menu-toggle"
          aria-label={t(mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню')}
          aria-expanded={mobileMenuOpen}
          aria-controls="header-actions"
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
      </div>
      <div
        id="header-actions"
        className={`header-right${mobileMenuOpen ? ' mobile-menu-open' : ''}`}
        onClick={(event) => {
          if (event.target.closest('button')) setMobileMenuOpen(false);
        }}
      >
        {['scene', 'interviews', 'evidence', 'accusation'].includes(screen) && (
          <div className="timer-pill">
            <span className="pulse-dot" /> {formattedTime}{' '}
            <span className="timer-label">{t('ВРЕМЯ ДЕЛА')}</span>
          </div>
        )}
        {playMode === 'team' && teamRoom?.room?.status === 'playing' && (
          <div className="team-status-pill">
            {t('КОМАНДА')} · {teamMembers.length}
          </div>
        )}
        {['home', 'cases'].includes(screen) && (
          <button
            className="star-total-button"
            onClick={() => {
              setStarsView('personal');
              setShowStars(true);
            }}
            aria-label={`${t('Мои звёзды')}: ${totalStars}`}
            title={t('Мои звёзды и рейтинг')}
          >
            <Icon
              name="star"
              size={14}
            />
            <b>{totalStars}</b>
          </button>
        )}
        {screen === 'home' && (
          <button
            className="account-header-button"
            onClick={() => setShowAccount(true)}
          >
            {account.nickname || t('Аккаунт')}
          </button>
        )}
        {screen === 'home' && (
          <button
            className="updates-header-btn"
            data-menu-label={t('Журнал обновлений')}
            onClick={() => setShowUpdates(true)}
            aria-label={t('Журнал обновлений')}
            title={t('Журнал обновлений')}
          >
            <Icon
              name="mail"
              size={19}
            />
          </button>
        )}
        {screen === 'home' && (
          <AdminEntry
            onClick={() => setScreen('admin')}
            label={t('Редактор дел')}
          />
        )}
        {preview && (
          <button
            className="pause-button"
            onClick={returnToEditor}
          >
            <Icon name="arrow-left" /> Редактор
          </button>
        )}
        <button
          className={`font-size-toggle${largeText ? ' active' : ''}`}
          onClick={() =>
            setLargeText((value) => {
              const next = !value;
              try {
                localStorage.setItem('dedektiv-large-text', String(next));
              } catch {
                /* Optional preference. */
              }
              return next;
            })
          }
          aria-pressed={largeText}
          aria-label={t(largeText ? 'Обычный размер текста' : 'Увеличить размер текста')}
          title={t(largeText ? 'Обычный размер текста' : 'Увеличить размер текста')}
        >
          <Icon
            name="type"
            size={18}
          />
        </button>
        <button
          className="language-toggle"
          data-menu-label={t('Язык')}
          onClick={() => setLanguage(language === 'ru' ? 'en' : 'ru')}
          aria-label="Change language"
          title="RU / EN"
        >
          {language.toUpperCase()}
        </button>
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`${t('Включить')} ${t(theme === 'dark' ? 'светлую' : 'тёмную')} ${t('тему')}`}
          title={`${t('Включить')} ${t(theme === 'dark' ? 'светлую' : 'тёмную')} ${t('тему')}`}
        >
          <Icon
            name={theme === 'dark' ? 'sun' : 'moon'}
            size={15}
          />
          <small>{t(theme === 'dark' ? 'Светлая' : 'Тёмная')}</small>
        </button>
        {['scene', 'interviews', 'evidence', 'accusation'].includes(screen) && (
          <button
            className="notebook-header-btn"
            onClick={() => setShowNotebook(true)}
          >
            <Icon
              name="notebook"
              size={16}
            />{' '}
            <span>{t('Блокнот')}</span>
          </button>
        )}
        {['scene', 'interviews', 'evidence', 'accusation'].includes(screen) && (
          <button
            className="board-header-btn"
            onClick={() => {
              setShowNotebook(false);
              setShowEvidence(false);
              setBoardShareMessage('');
              setShowBoard(true);
            }}
          >
            <Icon
              name="network"
              size={16}
            />{' '}
            <span>{t('Доска')}</span>
          </button>
        )}
        {['scene', 'interviews', 'evidence', 'accusation'].includes(screen) && (
          <button
            className="feature-header-btn"
            onClick={() => {
              setShowTimeline(true);
              setShowMap(false);
            }}
            aria-label={`${t('Открыть хронологию')}`}
            title={t('Хронология')}
          >
            <Icon
              name="clock"
              size={16}
            />{' '}
            <span>{t('Хронология')}</span>
          </button>
        )}
        {['scene', 'interviews', 'evidence', 'accusation'].includes(screen) && (
          <button
            className="feature-header-btn map-header-btn"
            onClick={() => {
              setShowMap(true);
              setShowTimeline(false);
            }}
            aria-label={t('Открыть карту места происшествия')}
            title={t('Карта места')}
          >
            <TreasureMapIcon />
            <span>{t('Карта')}</span>
          </button>
        )}
        <button
          className="header-link"
          onClick={() =>
            preview
              ? returnToEditor()
              : playMode === 'team' && teamRoom
                ? leaveRoom()
                : setScreen('home')
          }
        >
          {t('Главная')}
        </button>
        {['scene', 'interviews', 'evidence', 'accusation'].includes(screen) && (
          <button
            className="pause-button"
            disabled={playMode === 'team' && !teamIsLeader}
            onClick={() => changeTeamPause(true)}
          >
            <Icon
              name="pause"
              size={16}
            />{' '}
            <span>{t('Пауза')}</span>
          </button>
        )}
      </div>
    </header>
  );

  const progress = (active) => (
    <div className="progress-track">
      {[
        ['scene', t('Осмотр')],
        ['interviews', t('Допросы')],
        ['evidence', t('Улики')],
        ['accusation', t('Обвинение')],
      ].map(([id, label], index) => {
        const reached =
          ['scene', 'interviews', 'evidence', 'accusation', 'result'].indexOf(active) >=
          ['scene', 'interviews', 'evidence', 'accusation', 'result'].indexOf(id);
        return (
          <div
            className={`progress-step${active === id ? ' current' : ''}${reached ? ' reached' : ''}`}
            key={id}
          >
            <span className="progress-number">{index + 1}</span>
            <span>{label}</span>
          </div>
        );
      })}
    </div>
  );

  const personCard = (person) => (
    <button
      className={`person-card${selectedPerson === person.id ? ' selected' : ''}`}
      key={person.id}
      onClick={() => choosePerson(person)}
    >
      <Avatar
        person={person}
        masked={!revealedTopics[person.id]?.length && person.id !== lastWrongAccused}
        expression={person.id === lastWrongAccused ? 'angry' : 'neutral'}
      />
      <span className="person-card-copy">
        <strong>{t(person.name)}</strong>
        <small>{t(person.role)}</small>
      </span>
      <span className={`person-status${revealedTopics[person.id] ? ' is-done' : ''}`}>
        {revealedTopics[person.id] ? '✓' : '›'}
      </span>
    </button>
  );

  const selectCase = (caseId) => {
    const item = cases.find((entry) => entry.id === caseId);
    if (!item) return;
    setSelectedCaseId(caseId);
    setNotes('');
    setSelectedPerson(item.data.witnesses[0].id);
    setActivePeopleTab('witness');
    setScreen('briefing');
  };

  const returnToEditor = () => {
    try {
      localStorage.removeItem(`dedektiv-board-${selectedCaseId}-preview`);
      localStorage.removeItem(`dedektiv-board-seen-${selectedCaseId}-preview`);
    } catch {
      /* Preview storage is optional. */
    }
    setPreview(null);
    setSelectedCaseId('case-01');
    setPaused(false);
    setPlayMode('solo');
    setScreen('admin');
  };
  const previewDocument = (document, level) => {
    try {
      localStorage.removeItem(`dedektiv-board-${document.catalog.id}-preview`);
      localStorage.removeItem(`dedektiv-board-seen-${document.catalog.id}-preview`);
    } catch {
      /* Preview storage is optional. */
    }
    setPreview(document);
    setSelectedCaseId(document.catalog.id);
    setDifficulty(level);
    setPlayMode('solo');
    setPaused(false);
    setScreen('briefing');
  };

  const renderTeamVote = () => {
    if (
      playMode !== 'team' ||
      !teamRoom ||
      teamPaused ||
      !vote ||
      !['voting', 'leader_decision', 'no_votes'].includes(vote.status)
    )
      return null;
    const ballots = vote.votes || {};
    const submitted = Object.keys(ballots).length;
    const options =
      vote.status === 'leader_decision'
        ? vote.options.filter((item) => vote.tied_options?.includes(item.id))
        : vote.options;
    return (
      <div className="team-vote-backdrop">
        <section
          className="team-vote-card"
          role="dialog"
          aria-modal="true"
          aria-labelledby="team-vote-title"
        >
          <div className="team-vote-top">
            <span className="section-kicker">
              {t(vote.kind === 'accusation' ? 'ОБЩЕЕ РЕШЕНИЕ' : 'КОМАНДНОЕ ГОЛОСОВАНИЕ')}
            </span>
            {vote.status === 'voting' && (
              <span className="team-vote-clock">
                {String(Math.floor(voteSeconds / 60)).padStart(2, '0')}:
                {String(voteSeconds % 60).padStart(2, '0')}
              </span>
            )}
          </div>
          <h2 id="team-vote-title">{t(vote.prompt)}</h2>
          {vote.status === 'voting' && (
            <p className="team-vote-subtitle">
              {t('Раунд ')}
              {vote.round}
              {t(' из 2 · Проголосовало ')}
              {submitted}
              {t(' из ')}
              {teamMembers.length}. {t('Если все проголосуют, таймер остановится.')}
            </p>
          )}
          {vote.status === 'leader_decision' && (
            <p className="team-vote-subtitle">
              {t(
                'Повторное голосование снова завершилось ничьей. Теперь ответ выбирает лидер команды.',
              )}
            </p>
          )}
          {vote.status === 'no_votes' && (
            <p className="team-vote-subtitle">
              {t(
                'Никто не проголосовал за минуту. Лидер может взять подсказку, поставить игру на паузу или запустить голосование ещё раз.',
              )}
            </p>
          )}
          <div className="team-vote-options">
            {options.map((option) => {
              const count = Object.values(ballots).filter((choice) => choice === option.id).length;
              const percent = teamMembers.length
                ? Math.round((count / teamMembers.length) * 100)
                : 0;
              const selected = ballots[teamRoom.self_user_id] === option.id;
              return (
                <div
                  className={`team-vote-option${selected ? ' selected' : ''}`}
                  key={option.id}
                >
                  <button
                    disabled={vote.status !== 'voting'}
                    onClick={async () => {
                      try {
                        setTeamRoom(
                          await castTeamVote(teamRoom.room.code, vote.id, vote.round, option.id),
                        );
                      } catch (error) {
                        setTeamError(error.message || 'Не удалось принять голос.');
                      }
                    }}
                  >
                    <span>{t(option.label)}</span>
                    <span className="vote-progress">
                      <i style={{ width: `${percent}%` }} />
                    </span>
                  </button>
                  <span className="vote-tally">
                    <b>{count}</b>
                    <small>{t('голос.')}</small>
                  </span>
                  {vote.status === 'leader_decision' && teamIsLeader && (
                    <button
                      className="leader-final-pick"
                      onClick={async () => {
                        try {
                          setTeamRoom(
                            await resolveTeamVote(teamRoom.room.code, vote.id, option.id),
                          );
                        } catch (error) {
                          setTeamError(error.message || 'Не удалось зафиксировать ответ.');
                        }
                      }}
                    >
                      {t('Выбрать ответ')}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
          {vote.status === 'leader_decision' && !teamIsLeader && (
            <div className="team-wait-note">{t('Лидер выбирает итоговый ответ…')}</div>
          )}
          {vote.status === 'no_votes' && teamIsLeader && (
            <div className="team-no-vote-actions">
              <button
                className="button button-quiet"
                onClick={() => void changeTeamPause(true)}
              >
                {t('Пауза')}
              </button>
              <button
                className="button button-quiet"
                disabled={hintCount >= 3}
                onClick={takeTeamHint}
              >
                {t('Взять подсказку · −1 ★')}
              </button>
              <button
                className="button button-dark"
                onClick={restartNoVote}
              >
                {t('Голосовать ещё раз')}
              </button>
            </div>
          )}
          {vote.status === 'no_votes' && !teamIsLeader && (
            <div className="team-wait-note">{t('Ожидаем решение лидера команды…')}</div>
          )}
          {teamError && <div className="error-note">{teamError}</div>}
        </section>
      </div>
    );
  };

  const renderModal = () => {
    if (showFirstRunNotice)
      return (
        <div className="modal-backdrop">
          <section
            className="modal-card first-run-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="first-run-title"
          >
            <span className="section-kicker">
              {t('ПЕРВОЕ ПРОХОЖДЕНИЕ · ')}
              {t(selectedDifficulty.title).toUpperCase()}
            </span>
            <h2 id="first-run-title">{t('Перед началом расследования')}</h2>
            <p>
              {t(
                account.user
                  ? 'Ты вошёл в аккаунт, поэтому успешный результат первой попытки сохранится в рейтинге вместе со временем и звёздами. Повторные прохождения этого дела на этой сложности не меняют результат.'
                  : 'Это первое прохождение на выбранной сложности. Без аккаунта игра сохранит время и прогресс только в этом браузере. Чтобы попасть в рейтинг, войди или зарегистрируйся до начала.',
              )}
            </p>
            <label className="first-run-dismiss">
              <input
                type="checkbox"
                checked={hideFirstRunNotice}
                onChange={(event) => setHideFirstRunNotice(event.target.checked)}
              />
              <span>{t('Больше не показывать это предупреждение')}</span>
            </label>
            <div className="first-run-actions">
              {account.user && !account.nickname.trim() && (
                <button
                  className="button button-quiet"
                  onClick={() => {
                    setShowFirstRunNotice(false);
                    setShowAccount(true);
                  }}
                >
                  {t('Добавить игровое имя')}
                </button>
              )}
              {!account.user && (
                <button
                  className="button button-quiet"
                  onClick={() => {
                    setShowFirstRunNotice(false);
                    setShowAccount(true);
                  }}
                >
                  {t('Войти или зарегистрироваться')}
                </button>
              )}
              <button
                className="button button-quiet"
                onClick={() => setShowFirstRunNotice(false)}
              >
                {t('Вернуться к делу')}
              </button>
              {(!account.user || account.nickname.trim()) && (
                <button
                  className="button button-dark"
                  onClick={confirmFirstRun}
                >
                  {t(account.user ? 'Начать расследование' : 'Продолжить без онлайн-рейтинга')}{' '}
                  <Icon name="arrow-right" />
                </button>
              )}
            </div>
          </section>
        </div>
      );
    if (showStars)
      return (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowStars(false);
          }}
        >
          <section
            className="modal-card stars-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="stars-title"
          >
            <div className="stars-modal-heading">
              <div>
                <span className="section-kicker">{t('ЛИЧНЫЙ ПРОГРЕСС')}</span>
                <h2 id="stars-title">
                  {t(starsView === 'personal' ? 'Мои звёзды' : 'Общий рейтинг')}
                </h2>
              </div>
              <div className="stars-header-actions">
                <button
                  className="rating-switch-button"
                  onClick={() => setStarsView(starsView === 'personal' ? 'rating' : 'personal')}
                >
                  {starsView === 'personal' ? (
                    <>
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M3 17l6-6 4 3 7-9M14 5h6v6" />
                      </svg>
                      {t('Общий рейтинг')}
                    </>
                  ) : (
                    <>
                      <Icon name="arrow-left" /> {t('Мои звёзды')}
                    </>
                  )}
                </button>
                <button
                  className="modal-close"
                  onClick={() => setShowStars(false)}
                  aria-label={t('Закрыть')}
                >
                  <Icon name="x" />
                </button>
              </div>
            </div>
            {starsView === 'personal' ? (
              <>
                <div className="stars-total-card">
                  <span>{t('ВСЕГО ЗВЁЗД')}</span>
                  <b>
                    <Icon
                      name="star"
                      size={15}
                    />{' '}
                    {totalStars}
                  </b>
                </div>
                <div className="stars-history-heading">
                  <h3>{t('Награды за дела')}</h3>
                  <span>
                    {visibleStars.length}{' '}
                    {t(visibleStars.length === 1 ? 'прохождение' : 'прохождений')}
                  </span>
                </div>
                {visibleStars.length ? (
                  <div className="stars-history-list">
                    {[...visibleStars]
                      .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))
                      .map((entry) => {
                        const item = cases.find((candidate) => candidate.id === entry.caseId);
                        const level = difficulties.find(
                          (candidate) => candidate.id === entry.difficulty,
                        );
                        return (
                          <div
                            className="stars-history-row"
                            key={`${entry.caseId}-${entry.difficulty}`}
                          >
                            <div>
                              <strong>{t(item?.title || 'Дело')}</strong>
                              <small>
                                {t(level?.title || entry.difficulty)} ·{' '}
                                {t(entry.mode === 'team' ? 'Команда' : 'Соло')}
                                {entry.mode === 'team'
                                  ? ` · ${entry.teamSize} ${t('чел.')}`
                                  : ''} ·{' '}
                                {new Date(entry.completedAt).toLocaleDateString(
                                  language === 'en' ? 'en-US' : 'ru-RU',
                                )}
                              </small>
                            </div>
                            <b>
                              <Icon
                                name="star"
                                size={13}
                              />{' '}
                              {entry.stars}
                            </b>
                          </div>
                        );
                      })}
                  </div>
                ) : (
                  <div className="stars-empty">
                    {t('Заверши дело, чтобы получить первые звёзды.')}
                  </div>
                )}
                <div className="stars-modal-footer">
                  <span>
                    {t(account.user ? 'Сохранено в аккаунте' : 'Сохраняется в этом браузере')}
                  </span>
                </div>
              </>
            ) : (
              <>
                <PlayerRanking
                  cases={cases}
                  difficulties={difficulties}
                  t={t}
                />
                <div className="stars-modal-footer">
                  <span>{t('Рейтинг зарегистрированных игроков')}</span>
                </div>
              </>
            )}
          </section>
        </div>
      );
    if (showNotebook)
      return (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowNotebook(false);
          }}
        >
          <section
            className="modal-card notebook-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="notebook-title"
          >
            <button
              className="modal-close"
              onClick={() => setShowNotebook(false)}
              aria-label={t('Закрыть')}
            >
              <Icon name="x" />
            </button>
            <span className="section-kicker">{t('ЛИЧНЫЕ ЗАМЕТКИ')}</span>
            <h2 id="notebook-title">{t('Блокнот расследования')}</h2>
            <p>{t('Записывай наблюдения и версии своими словами. Блокнот виден только тебе.')}</p>
            <label className="notebook-free-notes">
              <span>{t('МОИ ЗАПИСИ')}</span>
              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder={t('Например: время отключения не совпадает с планом…')}
              />
            </label>
            {savedStatements.length > 0 && (
              <section className="notebook-statements">
                <h3>{t('Сохранённые показания')}</h3>
                {savedStatements.map((entry) => (
                  <article key={entry.id}>
                    <div>
                      <strong>{t(entry.title)}</strong>
                      <p>{t(entry.body)}</p>
                    </div>
                    <button
                      aria-label={`${t('Удалить')} ${t(entry.title)} ${t('из блокнота')}`}
                      title={t('Удалить из блокнота')}
                      onClick={() =>
                        setSavedStatements((current) =>
                          current.filter((item) => item.id !== entry.id),
                        )
                      }
                    >
                      <Icon
                        name="x"
                        size={14}
                      />
                    </button>
                  </article>
                ))}
              </section>
            )}
            <div className="modal-footer">
              <span>{t('Сохраняется вместе с прогрессом расследования')}</span>
              <button
                className="button button-dark"
                onClick={() => setShowNotebook(false)}
              >
                {t('Готово')}
              </button>
            </div>
          </section>
        </div>
      );
    if (showBoard)
      return (
        <InvestigationBoard
          open
          onClose={() => setShowBoard(false)}
          caseId={selectedCaseId}
          playerId={preview ? 'preview' : teamRoom?.self_user_id || 'solo'}
          materials={boardMaterials}
          sharedBoards={teamRoom?.room?.shared_state?.shared_boards || []}
          onShare={playMode === 'team' ? shareInvestigationBoard : null}
          sharing={boardShareBusy}
          shareMessage={boardShareMessage}
          t={t}
        />
      );
    if (showTimeline)
      return (
        <EventTimeline
          open
          onClose={() => setShowTimeline(false)}
          title={t(selectedCase.title)}
          events={timelineEvents.map((event) => ({
            ...event,
            title: t(event.title),
            detail: t(event.detail),
            source: t(event.source),
          }))}
          t={t}
        />
      );
    if (showMap)
      return (
        <CaseMap
          open
          onClose={() => setShowMap(false)}
          map={caseInfo?.map}
          people={people}
          currentEvidence={currentEvidence}
          studied={studied}
          difficulty={difficulty}
          t={t}
          language={language}
        />
      );
    if (showEvidence && activeClue)
      return (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeEvidence(false);
          }}
        >
          <section
            className="modal-card evidence-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="evidence-title"
          >
            <button
              className="modal-close"
              onClick={() => closeEvidence(false)}
              aria-label={t('Закрыть')}
            >
              <Icon name="x" />
            </button>
            <div className={`modal-evidence-art evidence-visual-${activeClue.id}`}>
              {activeClue.imageUrl ? (
                <img
                  className="clue-image"
                  src={activeClue.imageUrl}
                  alt={activeClue.title}
                />
              ) : activeClue.id.startsWith('clue') ? (
                <div className="generic-clue-art">
                  <span>{activeClue.icon}</span>
                  <small>{t(activeClue.title)}</small>
                </div>
              ) : activeClue.id === 'photo' ? (
                <div className="photo-large">
                  <div className="photo-darkroom">
                    <span className="photo-case">✦</span>
                    <span className={`photo-person photo-person-${difficulty}`}>
                      <i />
                      <b />
                      <b />
                    </span>
                  </div>
                  <div className={`photo-magnifier photo-magnifier-${difficulty}`}>
                    <span>{t('ФРАГМЕНТ ОДЕЖДЫ')}</span>
                    <i />
                    <i />
                  </div>
                </div>
              ) : activeClue.id === 'schedule' ? (
                <div className="schedule-card">
                  <span>{t(activeClue.title).toUpperCase()}</span>
                  <div>
                    <i />
                    <b />
                    <i />
                  </div>
                  <small>{t(activeClue.time)}</small>
                </div>
              ) : activeClue.id === 'keys' ? (
                <div className="document-card">
                  <span>{t(activeClue.title).toUpperCase()}</span>
                  <b>{t('ЖУРНАЛ ДОСТУПА')}</b>
                  <small>{t(activeClue.summary)}</small>
                </div>
              ) : activeClue.id === 'case' ? (
                <div className="glass-box glass-box-large">
                  <span>✦</span>
                </div>
              ) : activeClue.id === 'corridor' ? (
                <div className="wheel-tracks tracks-large">
                  <i />
                  <i />
                </div>
              ) : (
                <div className={`bag-shape bag-large bag-shape-${difficulty}`}>
                  <span>01</span>
                </div>
              )}
            </div>
            <div className="modal-evidence-copy">
              <span className="section-kicker">
                {t(activeClue.type).toUpperCase()} · {t(activeClue.time)}
              </span>
              <h2 id="evidence-title">{t(activeClue.title)}</h2>
              <p>{t(activeClue.details)}</p>
              {difficulty === 'easy' && (
                <div className="clue-insight insight-visible">
                  <span>{t('НАБЛЮДЕНИЕ')}</span>
                  <p>{t(activeClue.conclusion)}</p>
                </div>
              )}
              {difficulty === 'easy' && (
                <span className="easy-assist">{t('ДЕТАЛЬ ВЫДЕЛЕНА ДЛЯ ЛЁГКОГО УРОВНЯ')}</span>
              )}
            </div>
            <div className="modal-footer">
              <span>
                {t(studied.includes(activeClue.id) ? 'Улика изучена' : 'Запиши улику в материалы')}
              </span>
              <button
                className="button button-dark"
                onClick={() => closeEvidence(true)}
              >
                {t(studied.includes(activeClue.id) ? 'Закрыть' : 'Записать в материалы')}{' '}
                <Icon name="arrow-right" />
              </button>
            </div>
          </section>
        </div>
      );
    return null;
  };

  const savedRun = findLatestProgress();
  const savedCase = savedRun && cases.find((item) => item.id === savedRun.saved.caseId);
  const savedDifficulty =
    savedRun && difficulties.find((item) => item.id === savedRun.saved.difficulty);

  let content;
  if (screen === 'admin')
    content = (
      <AdminPage
        header={header}
        builtIns={builtInCases}
        features={builtInFeatures}
        published={published}
        onRefresh={refreshPublished}
        onPreview={previewDocument}
        onClose={() => {
          window.history.replaceState(null, '', window.location.pathname);
          setScreen('home');
        }}
      />
    );
  else if (screen === 'home')
    content = (
      <HomePage
        header={header}
        savedRun={savedRun}
        savedCase={savedCase}
        savedDifficulty={savedDifficulty}
        resumeProgress={resumeProgress}
        beginTeamFlow={beginTeamFlow}
        setScreen={setScreen}
        t={t}
      />
    );
  else if (screen === 'difficulty')
    content = (
      <DifficultyPage
        header={header}
        difficulties={difficulties}
        difficulty={difficulty}
        setDifficulty={setDifficulty}
        setScreen={setScreen}
        t={t}
      />
    );
  else if (screen === 'cases')
    content = (
      <CasesPage
        header={header}
        selectedDifficulty={selectedDifficulty}
        cases={cases.filter(
          (item) => !item.availableDifficulties || item.availableDifficulties.includes(difficulty),
        )}
        selectCase={selectCase}
        caseStars={caseStars}
        difficulty={difficulty}
        setScreen={setScreen}
        t={t}
      />
    );
  else if (screen === 'briefing')
    content = (
      <BriefingPage
        header={header}
        selectedCase={selectedCase}
        selectedDifficulty={selectedDifficulty}
        setScreen={setScreen}
        startSoloAttempt={startSoloAttempt}
        setPlayMode={setPlayMode}
        beginTeamFlow={beginTeamFlow}
        preview={Boolean(preview)}
        t={t}
      />
    );
  else if (screen === 'team')
    content = (
      <TeamSetupPage
        header={header}
        setScreen={setScreen}
        teamIntent={teamIntent}
        selectedCase={selectedCase}
        selectedDifficulty={selectedDifficulty}
        teamNickname={teamNickname}
        setTeamNickname={setTeamNickname}
        teamBusy={teamBusy}
        createRoom={createRoom}
        teamCodeInput={teamCodeInput}
        setTeamCodeInput={setTeamCodeInput}
        joinRoom={joinRoom}
        teamBackendConfigured={teamBackendConfigured}
        teamError={teamError}
        t={t}
      />
    );
  else if (screen === 'lobby')
    content = (
      <TeamLobbyPage
        header={header}
        teamRoom={teamRoom}
        cases={cases}
        selectedCase={selectedCase}
        difficulties={difficulties}
        teamMembers={teamMembers}
        teamIsLeader={teamIsLeader}
        teamBusy={teamBusy}
        startRoomGame={startRoomGame}
        teamError={teamError}
        leaveRoom={leaveRoom}
        t={t}
      />
    );
  else if (screen === 'scene')
    content = (
      <ScenePage
        header={header}
        progress={progress}
        selectedCase={selectedCase}
        branches={branches}
        branchChoice={branchChoice}
        playMode={playMode}
        launchVote={launchVote}
        setBranchChoice={setBranchChoice}
        caseVariant={caseVariant}
        people={people}
        acknowledgeBranch={acknowledgeBranch}
        t={t}
      />
    );
  else if (screen === 'interviews')
    content = (
      <InterviewsPage
        header={header}
        progress={progress}
        interviewNote={selectedCase.interviewNote}
        caseVariant={caseVariant}
        branchChoice={branchChoice}
        activePerson={activePerson}
        revealedTopics={revealedTopics}
        selectedTopics={selectedTopics}
        savedStatementIds={savedStatements.map((entry) => entry.id)}
        activePeopleTab={activePeopleTab}
        witnesses={witnesses}
        suspects={suspects}
        interviewedWitnesses={interviewedWitnesses}
        personCard={personCard}
        setActivePeopleTab={setActivePeopleTab}
        setSelectedPerson={setSelectedPerson}
        setShowNotebook={setShowNotebook}
        playMode={playMode}
        launchVote={launchVote}
        revealTopic={revealTopic}
        selectTopic={selectTopic}
        saveStatement={saveStatement}
        setScreen={setScreen}
        allWitnessesInterviewed={allWitnessesInterviewed}
        t={t}
      />
    );
  else if (screen === 'evidence')
    content = (
      <EvidencePage
        header={header}
        progress={progress}
        studied={studied}
        evidence={evidence}
        selectedDifficulty={selectedDifficulty}
        currentEvidence={currentEvidence}
        difficulty={difficulty}
        setActiveEvidence={setActiveEvidence}
        setShowEvidence={setShowEvidence}
        setScreen={setScreen}
        setShowNotebook={setShowNotebook}
        allEvidenceStudied={allEvidenceStudied}
        t={t}
      />
    );
  else if (screen === 'accusation')
    content = (
      <AccusationPage
        header={header}
        progress={progress}
        selectedCase={selectedCase}
        selectedDifficulty={selectedDifficulty}
        attempts={attempts}
        suspects={suspects}
        revealedTopics={revealedTopics}
        lastWrongAccused={lastWrongAccused}
        accused={accused}
        setAccused={setAccused}
        setReason={setReason}
        setAccusationError={setAccusationError}
        reasons={reasons}
        reason={reason}
        accusationError={accusationError}
        setScreen={setScreen}
        playMode={playMode}
        submitAccusation={submitAccusation}
        t={t}
      />
    );
  else
    content = (
      <ResultPage
        preview={Boolean(preview)}
        header={header}
        caseInfo={caseInfo}
        selectedCase={selectedCase}
        difficulty={difficulty}
        readSavedBoard={readSavedBoard}
        selectedCaseId={selectedCaseId}
        teamRoom={teamRoom}
        currentEvidence={currentEvidence}
        studied={studied}
        revealedTopics={revealedTopics}
        lastWrongAccused={lastWrongAccused}
        people={people}
        reasons={reasons}
        caseVariant={caseVariant}
        branchChoice={branchChoice}
        outcome={outcome}
        formattedTime={formattedTime}
        hintCount={hintCount}
        awardedNow={awardedNow}
        stars={stars}
        showSolution={showSolution}
        clearProgress={clearProgress}
        setScreen={setScreen}
        setPaused={setPaused}
        restartAttempt={restartAttempt}
        retryEasier={retryEasier}
        setShowSolution={setShowSolution}
        t={t}
      />
    );

  return (
    <div
      className="app-root"
      data-theme={theme}
      data-text-size={largeText ? 'large' : 'normal'}
      data-winter-decor={winterDecor ? 'on' : 'off'}
    >
      <CursorEffect />
      <WinterEffects
        enabled={winterDecor}
        snowing={
          winterDecor &&
          [
            'briefing',
            'team',
            'lobby',
            'scene',
            'interviews',
            'evidence',
            'accusation',
            'result',
          ].includes(screen)
        }
      />
      {content}
      <UpdatesInbox
        open={showUpdates}
        onClose={() => setShowUpdates(false)}
        t={t}
      />
      {showAccount && (
        <PlayerAccount
          account={account}
          onClose={() => setShowAccount(false)}
          t={t}
        />
      )}
      {renderModal()}
      {renderTeamVote()}
      {rankingNotice && (
        <div
          className="hint-toast"
          role="status"
        >
          <p>
            {t('Не удалось сохранить результат в рейтинге.')} {rankingNotice}
          </p>
          <button
            onClick={() => setRankingNotice('')}
            aria-label={t('Закрыть')}
          >
            <Icon name="x" />
          </button>
        </div>
      )}
      {paused && (
        <div className="pause-overlay">
          <div className="pause-card">
            <span className="pause-symbol">Ⅱ</span>
            <span className="section-kicker">{t('РАССЛЕДОВАНИЕ ПРИОСТАНОВЛЕНО')}</span>
            <h2>{t('Можно перевести дух.')}</h2>
            <p>{t('Таймер остановлен. Материалы дела временно недоступны.')}</p>
            {playMode === 'team' && (
              <p className="pause-leader-note">
                {t('Команда сможет продолжить, когда лидер снимет паузу.')}
              </p>
            )}
            {(playMode !== 'team' || teamIsLeader) && (
              <button
                className="button button-primary button-large"
                onClick={() => changeTeamPause(false)}
              >
                {t('Продолжить расследование')} <Icon name="arrow-right" />
              </button>
            )}
          </div>
        </div>
      )}
      {lastHint && !showNotebook && !showEvidence && !showBoard && !paused && (
        <div className="hint-toast">
          <div>
            <span>
              {t('ПОДСКАЗКА ')}
              {hintCount} / 3
            </span>
            <p>{t(lastHint)}</p>
          </div>
          <button
            onClick={() => setLastHint('')}
            aria-label={t('Закрыть подсказку')}
          >
            <Icon name="x" />
          </button>
        </div>
      )}
      {['scene', 'interviews', 'evidence', 'accusation'].includes(screen) && !paused && (
        <button
          className="floating-hint"
          onClick={playMode === 'team' ? takeTeamHint : giveHint}
          disabled={hintCount >= 3 || (playMode === 'team' && !teamIsLeader)}
        >
          <Icon
            name="star"
            size={15}
          />
          <b>{t(hintCount >= 3 ? 'Подсказки закончились' : 'Подсказка')}</b>
          <small>
            {3 - hintCount} {t('осталось')} · −1 ★
          </small>
        </button>
      )}
    </div>
  );
}

export default App;
