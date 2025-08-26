import React, { useState, useEffect, useCallback } from 'react';
import { Dice1, Dice2, Dice3, Dice4, Dice5, Dice6, Users, DollarSign, Home, Zap, Car, Shield, Star, Building, MapPin, Trophy, Anchor, Palmtree, Mountain, Sun } from 'lucide-react';

const COUNTRIES = {
  brazil: { name: 'Brazil', color: 'bg-green-600', cities: ['São Paulo', 'Rio de Janeiro'] },
  usa: { name: 'USA', color: 'bg-blue-600', cities: ['New York', 'Los Angeles'] },
  france: { name: 'France', color: 'bg-red-600', cities: ['Paris', 'Lyon'] },
  japan: { name: 'Japan', color: 'bg-purple-600', cities: ['Tokyo', 'Osaka'] },
  spain: { name: 'Spain', color: 'bg-orange-600', cities: ['Madrid', 'Barcelona'] },
  italy: { name: 'Italy', color: 'bg-pink-600', cities: ['Rome', 'Milan'] },
  germany: { name: 'Germany', color: 'bg-gray-600', cities: ['Berlin', 'Munich'] },
  australia: { name: 'Australia', color: 'bg-yellow-600', cities: ['Sydney', 'Melbourne'] }
};

const BEACHES = ['Copacabana', 'Ipanema', 'Miami Beach', 'Malibu'];

const LUCK_CARDS = [
  { text: "Pay double rent next time!", type: "bad", effect: "doubleRent" },
  { text: "50% discount on next rent!", type: "good", effect: "halfRent" },
  { text: "Go to World Cup!", type: "neutral", effect: "goToWorldCup" },
  { text: "Go to Start!", type: "good", effect: "goToStart" },
  { text: "Free prison pass!", type: "good", effect: "prisonPass" },
  { text: "Collect $200!", type: "good", effect: "money", amount: 200 },
  { text: "Pay $150 tax!", type: "bad", effect: "money", amount: -150 },
  { text: "Move 3 spaces forward!", type: "good", effect: "moveForward", spaces: 3 }
];

// Create board in quadrilateral format (9x4 = 36 spaces)
const createBoard = () => {
  const board = [];
  const countries = Object.keys(COUNTRIES);
  const beaches = [...BEACHES];
  let countryIndex = 0;
  let beachIndex = 0;
  
  // Bottom row (left to right, 0-8)
  for (let i = 0; i < 9; i++) {
    if (i === 0) {
      board.push({ id: 0, type: 'start', name: 'START', color: 'bg-green-500', icon: Star });
    } else if (i === 4) {
      board.push({ id: i, type: 'luck', name: 'LUCK', color: 'bg-yellow-500', icon: Zap });
    } else if (i === 7 && beachIndex < beaches.length) {
      board.push({ id: i, type: 'beach', name: beaches[beachIndex++], price: 250, rent: 40, color: 'bg-cyan-500', icon: Palmtree });
    } else {
      const country = countries[countryIndex % countries.length];
      const cityIndex = Math.floor(countryIndex / countries.length);
      board.push({
        id: i,
        type: 'city',
        name: COUNTRIES[country].cities[cityIndex] || `${COUNTRIES[country].name} City`,
        country,
        price: 120 + (countryIndex * 20),
        rent: 15 + (countryIndex * 3),
        color: COUNTRIES[country].color,
        icon: Building
      });
      countryIndex++;
    }
  }
  
  // Right column (top to bottom, 9-17)
  for (let i = 9; i < 18; i++) {
    if (i === 9) {
      board.push({ id: i, type: 'prison', name: 'PRISON', color: 'bg-gray-600', icon: Shield });
    } else if (i === 13) {
      board.push({ id: i, type: 'luck', name: 'LUCK', color: 'bg-yellow-500', icon: Zap });
    } else if (i === 16 && beachIndex < beaches.length) {
      board.push({ id: i, type: 'beach', name: beaches[beachIndex++], price: 280, rent: 45, color: 'bg-cyan-500', icon: Palmtree });
    } else {
      const country = countries[countryIndex % countries.length];
      const cityIndex = Math.floor(countryIndex / countries.length);
      board.push({
        id: i,
        type: 'city',
        name: COUNTRIES[country].cities[cityIndex] || `${COUNTRIES[country].name} City`,
        country,
        price: 120 + (countryIndex * 20),
        rent: 15 + (countryIndex * 3),
        color: COUNTRIES[country].color,
        icon: Building
      });
      countryIndex++;
    }
  }
  
  // Top row (right to left, 18-26)
  for (let i = 18; i < 27; i++) {
    if (i === 18) {
      board.push({ id: i, type: 'worldcup', name: 'WORLD CUP', color: 'bg-yellow-600', icon: Trophy });
    } else if (i === 22) {
      board.push({ id: i, type: 'luck', name: 'LUCK', color: 'bg-yellow-500', icon: Zap });
    } else if (i === 25 && beachIndex < beaches.length) {
      board.push({ id: i, type: 'beach', name: beaches[beachIndex++], price: 320, rent: 50, color: 'bg-cyan-500', icon: Palmtree });
    } else {
      const country = countries[countryIndex % countries.length];
      const cityIndex = Math.floor(countryIndex / countries.length);
      board.push({
        id: i,
        type: 'city',
        name: COUNTRIES[country].cities[cityIndex] || `${COUNTRIES[country].name} City`,
        country,
        price: 120 + (countryIndex * 20),
        rent: 15 + (countryIndex * 3),
        color: COUNTRIES[country].color,
        icon: Building
      });
      countryIndex++;
    }
  }
  
  // Left column (bottom to top, 27-35)
  for (let i = 27; i < 36; i++) {
    if (i === 27) {
      board.push({ id: i, type: 'teleport', name: 'TELEPORT', color: 'bg-purple-500', icon: Zap });
    } else if (i === 31) {
      board.push({ id: i, type: 'luck', name: 'LUCK', color: 'bg-yellow-500', icon: Zap });
    } else if (i === 34 && beachIndex < beaches.length) {
      board.push({ id: i, type: 'beach', name: beaches[beachIndex++], price: 350, rent: 55, color: 'bg-cyan-500', icon: Palmtree });
    } else {
      const country = countries[countryIndex % countries.length];
      const cityIndex = Math.floor(countryIndex / countries.length);
      board.push({
        id: i,
        type: 'city',
        name: COUNTRIES[country].cities[cityIndex] || `${COUNTRIES[country].name} City`,
        country,
        price: 120 + (countryIndex * 20),
        rent: 15 + (countryIndex * 3),
        color: COUNTRIES[country].color,
        icon: Building
      });
      countryIndex++;
    }
  }
  
  return board;
};

const BOARD_SPACES = createBoard();
const PLAYER_AVATARS = ['🚗', '🚲', '⛵', '🎩', '🚀', '🎮'];
const PLAYER_COLORS = ['bg-red-400', 'bg-blue-400', 'bg-green-400', 'bg-yellow-400', 'bg-purple-400', 'bg-pink-400'];

const DiceIcon = ({ value, className = "" }) => {
  const icons = [Dice1, Dice2, Dice3, Dice4, Dice5, Dice6];
  const Icon = icons[value - 1];
  return <Icon className={className} />;
};

const GameBoard = ({ players, currentPlayer, onSpaceClick, properties }) => {
  const getBoardPosition = (index) => {
    const spaceSize = 80;
    const boardMargin = 60;
    
    let x, y;
    
    if (index < 9) {
      // Bottom row (left to right, 0-8)
      x = index * spaceSize + boardMargin;
      y = 8 * spaceSize + boardMargin;
    } else if (index < 18) {
      // Right column (bottom to top, 9-17)
      x = 8 * spaceSize + boardMargin;
      y = (8 - (index - 9)) * spaceSize + boardMargin;
    } else if (index < 27) {
      // Top row (right to left, 18-26)
      x = (8 - (index - 18)) * spaceSize + boardMargin;
      y = boardMargin;
    } else {
      // Left column (top to bottom, 27-35)
      x = boardMargin;
      y = (index - 27 + 1) * spaceSize + boardMargin;
    }
    
    return { x, y };
  };

  return (
    <div className="w-full h-full bg-gradient-to-br from-green-100 to-blue-100 rounded-lg shadow-lg p-4 overflow-hidden">
      <div className="relative w-full h-full min-h-[600px]">
        {/* Center Logo */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center bg-white rounded-lg p-6 shadow-md">
          <DollarSign className="w-12 h-12 text-green-600 mx-auto mb-2" />
          <h3 className="font-bold text-lg text-gray-800">Business</h3>
          <h3 className="font-bold text-lg text-gray-800">Empire</h3>
          <div className="mt-2 text-xs text-gray-600">
            <p>Win Conditions:</p>
            <p className="text-xs">• 3 Monopolies</p>
            <p className="text-xs">• All 4 Beaches</p>
          </div>
        </div>

        {/* Board Spaces */}
        {BOARD_SPACES.map((space, index) => {
          const position = getBoardPosition(index);
          const property = properties[space.id];
          const Icon = space.icon || Building;
          const isCurrentPlayerHere = players[currentPlayer]?.position === index;
          
          return (
            <div
              key={space.id}
              className={`absolute w-18 h-18 sm:w-20 sm:h-20 ${space.color} rounded-lg shadow-md cursor-pointer transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center text-white text-xs font-bold hover:scale-105 transition-transform ${isCurrentPlayerHere ? 'ring-4 ring-yellow-400 animate-pulse' : ''}`}
              style={{ left: position.x, top: position.y }}
              onClick={() => onSpaceClick(space)}
            >
              {property && (
                <div className={`absolute -top-1 -right-1 w-5 h-5 rounded-full ${PLAYER_COLORS[property.owner]} border-2 border-white flex items-center justify-center`}>
                  <span className="text-xs">{PLAYER_AVATARS[property.owner]}</span>
                </div>
              )}
              
              {property && property.buildings > 0 && (
                <div className="absolute -top-2 -left-1 flex">
                  {[...Array(Math.min(property.buildings, 3))].map((_, i) => (
                    <div key={i} className="w-2 h-2 bg-red-500 rounded-sm mr-1 border border-white"></div>
                  ))}
                  {property.hotel && (
                    <div className="w-3 h-2 bg-yellow-500 rounded-sm border border-white"></div>
                  )}
                </div>
              )}
              
              <Icon className="w-5 h-5 sm:w-6 sm:h-6 mb-1" />
              <span className="text-center leading-tight text-xs px-1">
                {space.name.split(' ').slice(0, 2).join(' ')}
              </span>
              {space.price && <span className="text-xs">${space.price}</span>}
            </div>
          );
        })}

        {/* Players */}
        {players.map((player, playerIndex) => {
          if (player.position === undefined) return null;
          
          const position = getBoardPosition(player.position);
          const offset = (playerIndex - 2.5) * 8;
          
          return (
            <div
              key={playerIndex}
              className={`absolute w-7 h-7 sm:w-8 sm:h-8 ${PLAYER_COLORS[playerIndex]} rounded-full shadow-md transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-sm transition-all duration-500 ${currentPlayer === playerIndex ? 'ring-3 ring-yellow-400 animate-pulse' : ''}`}
              style={{
                left: position.x + (Math.cos((playerIndex / players.length) * 2 * Math.PI) * offset),
                top: position.y + (Math.sin((playerIndex / players.length) * 2 * Math.PI) * offset)
              }}
            >
              {PLAYER_AVATARS[playerIndex]}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const PlayerPanel = ({ players, currentPlayer, properties }) => {
  const getPlayerMonopolies = (playerIndex) => {
    const playerProperties = Object.values(properties).filter(p => p.owner === playerIndex);
    const monopolies = [];
    
    // Check city monopolies
    Object.keys(COUNTRIES).forEach(country => {
      const countryProperties = playerProperties.filter(p => p.space.country === country);
      if (countryProperties.length === COUNTRIES[country].cities.length) {
        monopolies.push(country);
      }
    });
    
    return monopolies;
  };

  const getPlayerBeaches = (playerIndex) => {
    return Object.values(properties).filter(p => p.owner === playerIndex && p.space.type === 'beach').length;
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3 mt-4">
      {players.map((player, index) => {
        const monopolies = getPlayerMonopolies(index);
        const beaches = getPlayerBeaches(index);
        
        return (
          <div
            key={index}
            className={`p-3 rounded-lg shadow-md ${PLAYER_COLORS[index]} ${currentPlayer === index ? 'ring-2 ring-yellow-400' : ''} ${player.bankrupt ? 'opacity-50' : ''}`}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg sm:text-xl">{PLAYER_AVATARS[index]}</span>
              <div className="flex-1">
                <h3 className="font-bold text-white text-sm">Player {index + 1}</h3>
                <p className="text-xs text-white opacity-80">${player.money}</p>
              </div>
            </div>
            
            <div className="text-xs text-white opacity-80 space-y-1">
              <div>Properties: {Object.values(properties).filter(p => p.owner === index).length}</div>
              <div>Monopolies: {monopolies.length}/3</div>
              <div>Beaches: {beaches}/4</div>
              {player.prisonTurns > 0 && <div className="text-red-200">Prison: {player.prisonTurns} turns</div>}
              {player.effects && Object.keys(player.effects).length > 0 && (
                <div className="text-yellow-200">Effects: {Object.keys(player.effects).join(', ')}</div>
              )}
              {player.bankrupt && <span className="text-red-200 font-bold">BANKRUPT</span>}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const GameLog = ({ logs }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-3 h-full flex flex-col overflow-hidden">
      <h3 className="font-bold text-base mb-2 flex items-center gap-2">
        <Users className="w-4 h-4" />
        Game Log
      </h3>
      <div className="flex-1 overflow-y-auto space-y-1">
        {logs.slice(-20).map((log, index) => (
          <div key={index} className="text-xs text-gray-600 py-1 border-b border-gray-100 last:border-b-0">
            {log}
          </div>
        ))}
      </div>
    </div>
  );
};

export default function MonopolyGame() {
  const [gameState, setGameState] = useState('setup');
  const [players, setPlayers] = useState([]);
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [dice, setDice] = useState([1, 1]);
  const [properties, setProperties] = useState({});
  const [logs, setLogs] = useState([]);
  const [showPropertyDialog, setShowPropertyDialog] = useState(null);
  const [showLuckDialog, setShowLuckDialog] = useState(null);
  const [showWorldCupDialog, setShowWorldCupDialog] = useState(false);
  const [showTeleportDialog, setShowTeleportDialog] = useState(false);
  const [rolling, setRolling] = useState(false);
  const [consecutiveDoubles, setConsecutiveDoubles] = useState(0);
  const [turnEnded, setTurnEnded] = useState(false);

  const startGame = (numPlayers) => {
    const newPlayers = Array(numPlayers).fill().map((_, i) => ({
      id: i,
      money: 2000,
      position: 0,
      bankrupt: false,
      prisonTurns: 0,
      effects: {},
      canTeleport: false
    }));
    
    setPlayers(newPlayers);
    setCurrentPlayer(0);
    setGameState('playing');
    setProperties({});
    setConsecutiveDoubles(0);
    setTurnEnded(false);
    setLogs(['Game started! Player 1 goes first.']);
  };

  const addLog = (message) => {
    setLogs(prev => [...prev, message]);
  };

  const rollDice = () => {
    if (rolling || players[currentPlayer].prisonTurns > 0 || turnEnded) return;
    
    setRolling(true);
    
    let rollCount = 0;
    const rollInterval = setInterval(() => {
      setDice([Math.floor(Math.random() * 6) + 1, Math.floor(Math.random() * 6) + 1]);
      rollCount++;
      
      if (rollCount >= 10) {
        clearInterval(rollInterval);
        const finalDice = [Math.floor(Math.random() * 6) + 1, Math.floor(Math.random() * 6) + 1];
        setDice(finalDice);
        
        const isDouble = finalDice[0] === finalDice[1];
        
        if (isDouble) {
          const newDoubles = consecutiveDoubles + 1;
          setConsecutiveDoubles(newDoubles);
          
          if (newDoubles === 3) {
            // Go to prison
            goToPrison();
            setConsecutiveDoubles(0);
            setRolling(false);
            // Auto end turn after going to prison
            setTimeout(() => {
              endTurn();
            }, 2000);
            return;
          }
          
          addLog(`Player ${currentPlayer + 1} rolled doubles! Gets another turn.`);
          // Don't end turn on doubles
        } else {
          setConsecutiveDoubles(0);
          // End turn after processing move unless it's doubles
          setTurnEnded(true);
        }
        
        if (players[currentPlayer].canTeleport) {
          setShowTeleportDialog(true);
          setRolling(false);
        } else {
          movePlayer(finalDice[0] + finalDice[1], !isDouble);
          setRolling(false);
        }
      }
    }, 100);
  };

  const payPrisonFine = () => {
    if (players[currentPlayer].money >= 200) {
      setPlayers(prev => {
        const newPlayers = [...prev];
        newPlayers[currentPlayer].money -= 200;
        newPlayers[currentPlayer].prisonTurns = 0;
        return newPlayers;
      });
      addLog(`Player ${currentPlayer + 1} paid $200 to get out of prison`);
    }
  };

  const goToPrison = () => {
    setPlayers(prev => {
      const newPlayers = [...prev];
      newPlayers[currentPlayer].position = 9; // Prison position
      newPlayers[currentPlayer].prisonTurns = 3;
      return newPlayers;
    });
    addLog(`Player ${currentPlayer + 1} went to prison for rolling 3 doubles!`);
  };

  const movePlayer = (steps, shouldEndTurn) => {
    setPlayers(prev => {
      const newPlayers = [...prev];
      const player = newPlayers[currentPlayer];
      const oldPosition = player.position;
      const newPosition = (oldPosition + steps) % BOARD_SPACES.length;
      
      player.position = newPosition;
      player.canTeleport = false;
      
      // Pass START bonus
      if (newPosition < oldPosition) {
        player.money += 300;
        addLog(`Player ${currentPlayer + 1} passed START! Collected $300`);
      }
      
      const space = BOARD_SPACES[newPosition];
      addLog(`Player ${currentPlayer + 1} rolled ${steps} and moved to ${space.name}`);
      
      setTimeout(() => handleLandOnSpace(space, shouldEndTurn), 500);
      
      return newPlayers;
    });
  };

  const handleLandOnSpace = (space, shouldEndTurn) => {
    if (space.type === 'city' || space.type === 'beach') {
      const property = properties[space.id];
      
      if (!property) {
        // Unowned property - show dialog but don't auto end turn
        setShowPropertyDialog(space);
        return;
      } else if (property.owner !== currentPlayer) {
        const baseRent = space.rent;
        let finalRent = baseRent;
        
        // Calculate rent with buildings
        if (property.buildings > 0) {
          finalRent = baseRent * (1 + property.buildings * 0.5);
          if (property.hotel) {
            finalRent *= 2;
          }
        }
        
        // Apply effects
        const currentPlayerObj = players[currentPlayer];
        if (currentPlayerObj.effects?.doubleRent) {
          finalRent *= 2;
          setPlayers(prev => {
            const newPlayers = [...prev];
            delete newPlayers[currentPlayer].effects.doubleRent;
            return newPlayers;
          });
        }
        if (currentPlayerObj.effects?.halfRent) {
          finalRent *= 0.5;
          setPlayers(prev => {
            const newPlayers = [...prev];
            delete newPlayers[currentPlayer].effects.halfRent;
            return newPlayers;
          });
        }
        
        setPlayers(prev => {
          const newPlayers = [...prev];
          newPlayers[currentPlayer].money -= finalRent;
          newPlayers[property.owner].money += finalRent;
          
          addLog(`Player ${currentPlayer + 1} paid $${Math.round(finalRent)} rent to Player ${property.owner + 1}`);
          
          if (newPlayers[currentPlayer].money < 0) {
            newPlayers[currentPlayer].bankrupt = true;
            addLog(`Player ${currentPlayer + 1} went bankrupt!`);
          }
          
          return newPlayers;
        });
      } else if (property.owner === currentPlayer && property.buildings < 3) {
        // Own property, can build - show dialog but don't auto end turn
        setShowPropertyDialog(space);
        return;
      }
    } else if (space.type === 'luck') {
      const card = LUCK_CARDS[Math.floor(Math.random() * LUCK_CARDS.length)];
      setShowLuckDialog(card);
      return;
    } else if (space.type === 'prison') {
      goToPrison();
    } else if (space.type === 'worldcup') {
      setShowWorldCupDialog(true);
      return;
    } else if (space.type === 'teleport') {
      setPlayers(prev => {
        const newPlayers = [...prev];
        newPlayers[currentPlayer].canTeleport = true;
        return newPlayers;
      });
      addLog(`Player ${currentPlayer + 1} can teleport to any space next turn!`);
    }
    
    // Auto end turn if shouldEndTurn is true
    if (shouldEndTurn) {
      setTimeout(() => {
        endTurn();
      }, 1500);
    }
  };

  const buyProperty = (space) => {
    const property = properties[space.id];
    const isBuilding = property && property.owner === currentPlayer;
    
    if (isBuilding) {
      // Build houses/hotel
      const buildingCost = space.price * 0.5;
      
      setPlayers(prev => {
        const newPlayers = [...prev];
        newPlayers[currentPlayer].money -= buildingCost;
        return newPlayers;
      });
      
      setProperties(prev => ({
        ...prev,
        [space.id]: {
          ...prev[space.id],
          buildings: prev[space.id].buildings + 1,
          hotel: prev[space.id].buildings + 1 >= 3 ? true : false
        }
      }));
      
      addLog(`Player ${currentPlayer + 1} built a ${property.buildings >= 2 ? 'hotel' : 'house'} on ${space.name}`);
    } else {
      // Buy property
      setPlayers(prev => {
        const newPlayers = [...prev];
        newPlayers[currentPlayer].money -= space.price;
        return newPlayers;
      });
      
      setProperties(prev => ({
        ...prev,
        [space.id]: { owner: currentPlayer, space, buildings: 0, hotel: false }
      }));
      
      addLog(`Player ${currentPlayer + 1} bought ${space.name} for $${space.price}`);
    }
    
    setShowPropertyDialog(null);
    checkWinConditions();
    
    // Auto end turn if it was supposed to end after this action
    if (turnEnded) {
      setTimeout(() => {
        endTurn();
      }, 1000);
    }
  };

  const checkWinConditions = () => {
    setTimeout(() => {
      setPlayers(prev => {
        prev.forEach((player, index) => {
          const playerProperties = Object.values(properties).filter(p => p.owner === index);
          
          // Check monopolies
          const monopolies = Object.keys(COUNTRIES).filter(country => {
            const countryProperties = playerProperties.filter(p => p.space.country === country);
            return countryProperties.length === COUNTRIES[country].cities.length;
          });
          
          // Check beaches
          const beaches = playerProperties.filter(p => p.space.type === 'beach').length;
          
          if (monopolies.length >= 3) {
            setGameState('ended');
            addLog(`Player ${index + 1} wins with 3 monopolies!`);
            return;
          }
          
          if (beaches === 4) {
            setGameState('ended');
            addLog(`Player ${index + 1} wins by owning all beaches!`);
            return;
          }
        });
        
        return prev;
      });
    }, 100);
  };

  const handleLuckCard = (card) => {
    switch (card.effect) {
      case 'doubleRent':
        setPlayers(prev => {
          const newPlayers = [...prev];
          newPlayers[currentPlayer].effects = { ...newPlayers[currentPlayer].effects, doubleRent: true };
          return newPlayers;
        });
        break;
      case 'halfRent':
        setPlayers(prev => {
          const newPlayers = [...prev];
          newPlayers[currentPlayer].effects = { ...newPlayers[currentPlayer].effects, halfRent: true };
          return newPlayers;
        });
        break;
      case 'goToWorldCup':
        setPlayers(prev => {
          const newPlayers = [...prev];
          newPlayers[currentPlayer].position = 18;
          return newPlayers;
        });
        break;
      case 'goToStart':
        setPlayers(prev => {
          const newPlayers = [...prev];
          newPlayers[currentPlayer].position = 0;
          newPlayers[currentPlayer].money += 300;
          return newPlayers;
        });
        break;
      case 'prisonPass':
        setPlayers(prev => {
          const newPlayers = [...prev];
          newPlayers[currentPlayer].effects = { ...newPlayers[currentPlayer].effects, prisonPass: true };
          return newPlayers;
        });
        break;
      case 'money':
        setPlayers(prev => {
          const newPlayers = [...prev];
          newPlayers[currentPlayer].money += card.amount;
          return newPlayers;
        });
        break;
      case 'moveForward':
        movePlayer(card.spaces, turnEnded);
        setShowLuckDialog(null);
        return;
    }
    
    addLog(`Player ${currentPlayer + 1}: ${card.text}`);
    setShowLuckDialog(null);
    
    // Auto end turn if it was supposed to end
    if (turnEnded) {
      setTimeout(() => {
        endTurn();
      }, 1000);
    }
  };

  const handleWorldCup = (propertyId) => {
    if (propertyId) {
      setProperties(prev => ({
        ...prev,
        [propertyId]: {
          ...prev[propertyId],
          worldCupBonus: true
        }
      }));
      addLog(`Player ${currentPlayer + 1} enhanced ${properties[propertyId].space.name} with World Cup bonus!`);
    }
    setShowWorldCupDialog(false);
    
    // Auto end turn if it was supposed to end
    if (turnEnded) {
      setTimeout(() => {
        endTurn();
      }, 1000);
    }
  };

  const handleTeleport = (position) => {
    setPlayers(prev => {
      const newPlayers = [...prev];
      newPlayers[currentPlayer].position = position;
      newPlayers[currentPlayer].canTeleport = false;
      return newPlayers;
    });
    addLog(`Player ${currentPlayer + 1} teleported to ${BOARD_SPACES[position].name}!`);
    setShowTeleportDialog(false);
    handleLandOnSpace(BOARD_SPACES[position], turnEnded);
  };

  const endTurn = () => {
    // Reduce prison turns
    if (players[currentPlayer].prisonTurns > 0) {
      setPlayers(prev => {
        const newPlayers = [...prev];
        newPlayers[currentPlayer].prisonTurns--;
        if (newPlayers[currentPlayer].prisonTurns === 0) {
          addLog(`Player ${currentPlayer + 1} is released from prison!`);
        }
        return newPlayers;
      });
    }
    
    let nextPlayer = (currentPlayer + 1) % players.length;
    
    // Skip bankrupt players
    while (players[nextPlayer]?.bankrupt && nextPlayer !== currentPlayer) {
      nextPlayer = (nextPlayer + 1) % players.length;
    }
    
    setCurrentPlayer(nextPlayer);
    setConsecutiveDoubles(0);
    setTurnEnded(false);
    
    // Check for game end
    const activePlayers = players.filter(p => !p.bankrupt);
    if (activePlayers.length === 1) {
      setGameState('ended');
      addLog(`Player ${activePlayers[0].id + 1} wins the game!`);
    }
  };

  if (gameState === 'setup') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4 sm:p-6">
        <div className="max-w-md mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-8 flex items-center justify-center gap-3">
            <DollarSign className="w-8 h-8 sm:w-10 sm:h-10 text-green-600" />
            Business Empire
          </h1>
          
          <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold mb-6">Start New Game</h2>
            <p className="text-gray-600 mb-6">Choose the number of players (2-6)</p>
            
            <div className="space-y-3">
              {[2, 3, 4, 5, 6].map(num => (
                <button
                  key={num}
                  onClick={() => startGame(num)}
                  className="w-full py-3 px-6 bg-gradient-to-r from-blue-500 to-green-500 text-white font-bold rounded-lg hover:from-blue-600 hover:to-green-600 transition-all duration-200 transform hover:scale-105"
                >
                  {num} Players
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gradient-to-br from-blue-50 to-green-50 p-2 sm:p-4 overflow-hidden">
      <div className="h-full flex flex-col">
        <h1 className="text-xl sm:text-2xl font-bold text-center text-gray-800 mb-2 sm:mb-4 flex items-center justify-center gap-2">
          <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
          Business Empire
        </h1>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-3 lg:gap-4 min-h-0">
          {/* Game Board */}
          <div className="lg:col-span-3 flex flex-col min-h-0">
            <GameBoard 
              players={players}
              currentPlayer={currentPlayer}
              onSpaceClick={(space) => {
                // Only show dialog if player is on this space and it's a property
                if (players[currentPlayer]?.position === space.id && (space.type === 'city' || space.type === 'beach')) {
                  setShowPropertyDialog(space);
                }
              }}
              properties={properties}
            />
            
            {/* Game Controls */}
            {gameState === 'playing' && (
              <div className="mt-2 sm:mt-3">
                <div className="bg-white rounded-lg shadow-md p-2 sm:p-3">
                  <h3 className="font-bold text-base sm:text-lg mb-3 text-center">
                    Player {currentPlayer + 1}'s Turn {PLAYER_AVATARS[currentPlayer]}
                    {players[currentPlayer].prisonTurns > 0 && (
                      <span className="text-red-600 block sm:inline"> (In Prison: {players[currentPlayer].prisonTurns} turns)</span>
                    )}
                  </h3>
                  
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <div className="flex gap-2">
                      <DiceIcon value={dice[0]} className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
                      <DiceIcon value={dice[1]} className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
                    </div>
                    <span className="font-bold text-lg sm:text-xl">= {dice[0] + dice[1]}</span>
                    {dice[0] === dice[1] && <span className="text-green-600 font-bold text-sm sm:text-base">DOUBLE!</span>}
                  </div>
                  
                  <div className="flex gap-2 sm:gap-4 justify-center flex-wrap">
                    <button
                      onClick={rollDice}
                      disabled={rolling || turnEnded || (players[currentPlayer].prisonTurns > 0 && dice[0] !== dice[1])}
                      className={`px-4 sm:px-6 py-2 sm:py-3 font-bold rounded-lg transition-all text-sm sm:text-base ${rolling || turnEnded || (players[currentPlayer].prisonTurns > 0 && dice[0] !== dice[1])
                        ? 'bg-gray-400 cursor-not-allowed text-gray-600' 
                        : 'bg-blue-500 hover:bg-blue-600 text-white transform hover:scale-105'
                      }`}
                    >
                      {rolling ? 'Rolling...' : players[currentPlayer].prisonTurns > 0 ? 'Roll for Release' : 'Roll Dice'}
                    </button>
                    
                    {players[currentPlayer].prisonTurns > 0 && (
                      <button
                        onClick={payPrisonFine}
                        disabled={players[currentPlayer].money < 200}
                        className={`px-3 sm:px-4 py-2 sm:py-3 font-bold rounded-lg transition-all text-sm sm:text-base ${players[currentPlayer].money >= 200
                          ? 'bg-yellow-500 hover:bg-yellow-600 text-white transform hover:scale-105'
                          : 'bg-gray-400 cursor-not-allowed text-gray-600'
                        }`}
                      >
                        Pay $200
                      </button>
                    )}
                    
                    <button
                      onClick={endTurn}
                      className="px-4 sm:px-6 py-2 sm:py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg transition-all transform hover:scale-105 text-sm sm:text-base"
                    >
                      End Turn
                    </button>
                  </div>
                  
                  {turnEnded && !showPropertyDialog && !showLuckDialog && !showWorldCupDialog && !showTeleportDialog && (
                    <div className="mt-3 text-center text-sm text-green-600 font-bold">
                      Turn will end automatically...
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Side Panel */}
          <div className="flex flex-col gap-2 sm:gap-3 min-h-0">
            <PlayerPanel players={players} currentPlayer={currentPlayer} properties={properties} />
            <div className="flex-1 min-h-0">
              <GameLog logs={logs} />
            </div>
          </div>
        </div>
      </div>

      {/* Property Dialog - Only shows if player is on the space */}
      {showPropertyDialog && players[currentPlayer]?.position === showPropertyDialog.id && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl p-4 sm:p-6 max-w-md w-full">
            <h3 className="text-lg sm:text-xl font-bold mb-4">{showPropertyDialog.name}</h3>
            {showPropertyDialog.country && (
              <div className={`inline-block px-2 py-1 rounded text-white text-sm mb-2 ${COUNTRIES[showPropertyDialog.country].color}`}>
                {COUNTRIES[showPropertyDialog.country].name}
              </div>
            )}
            
            <div className="space-y-2 mb-6 text-sm sm:text-base">
              <p><strong>Price:</strong> ${showPropertyDialog.price}</p>
              <p><strong>Rent:</strong> ${showPropertyDialog.rent}</p>
              <p><strong>Your Money:</strong> ${players[currentPlayer]?.money}</p>
              
              {properties[showPropertyDialog.id] && properties[showPropertyDialog.id].owner === currentPlayer && (
                <div>
                  <p><strong>Buildings:</strong> {properties[showPropertyDialog.id].buildings}/3</p>
                  {properties[showPropertyDialog.id].hotel && <p className="text-yellow-600"><strong>Has Hotel!</strong></p>}
                  <p><strong>Building Cost:</strong> ${Math.round(showPropertyDialog.price * 0.5)}</p>
                </div>
              )}
            </div>
            
            <div className="flex gap-3">
              {!properties[showPropertyDialog.id] ? (
                <button
                  onClick={() => buyProperty(showPropertyDialog)}
                  disabled={players[currentPlayer]?.money < showPropertyDialog.price}
                  className={`flex-1 py-2 px-4 rounded-lg font-bold text-sm sm:text-base ${players[currentPlayer]?.money >= showPropertyDialog.price
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Buy Property
                </button>
              ) : properties[showPropertyDialog.id].owner === currentPlayer && properties[showPropertyDialog.id].buildings < 3 ? (
                <button
                  onClick={() => buyProperty(showPropertyDialog)}
                  disabled={players[currentPlayer]?.money < (showPropertyDialog.price * 0.5)}
                  className={`flex-1 py-2 px-4 rounded-lg font-bold text-sm sm:text-base ${players[currentPlayer]?.money >= (showPropertyDialog.price * 0.5)
                    ? 'bg-blue-500 hover:bg-blue-600 text-white'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Build {properties[showPropertyDialog.id].buildings === 2 ? 'Hotel' : 'House'}
                </button>
              ) : null}
              
              <button
                onClick={() => {
                  setShowPropertyDialog(null);
                  if (turnEnded) {
                    setTimeout(() => endTurn(), 500);
                  }
                }}
                className="flex-1 py-2 px-4 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-bold text-sm sm:text-base"
              >
                {!properties[showPropertyDialog.id] ? 'Skip' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Luck Card Dialog */}
      {showLuckDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`rounded-lg shadow-xl p-4 sm:p-6 max-w-md w-full text-white ${showLuckDialog.type === 'good' ? 'bg-green-600' : showLuckDialog.type === 'bad' ? 'bg-red-600' : 'bg-blue-600'}`}>
            <h3 className="text-xl sm:text-2xl font-bold mb-4 text-center">LUCK CARD</h3>
            <p className="text-base sm:text-lg text-center mb-6">{showLuckDialog.text}</p>
            <button
              onClick={() => handleLuckCard(showLuckDialog)}
              className="w-full py-3 bg-white text-gray-800 font-bold rounded-lg hover:bg-gray-100"
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* World Cup Dialog */}
      {showWorldCupDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-yellow-600 text-white rounded-lg shadow-xl p-4 sm:p-6 max-w-md w-full">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 text-center flex items-center justify-center gap-2">
              <Trophy className="w-6 h-6 sm:w-8 sm:h-8" />
              WORLD CUP!
            </h3>
            <p className="text-center mb-6 text-sm sm:text-base">Select one of your properties to enhance with 3x rent multiplier!</p>
            
            <div className="space-y-2 mb-6 max-h-48 overflow-y-auto">
              {Object.values(properties)
                .filter(p => p.owner === currentPlayer && (p.space.type === 'city' || p.space.type === 'beach'))
                .map(property => (
                  <button
                    key={property.space.id}
                    onClick={() => handleWorldCup(property.space.id)}
                    className="w-full p-2 bg-white text-gray-800 rounded hover:bg-gray-100 text-left text-sm"
                  >
                    {property.space.name} (Buildings: {property.buildings})
                  </button>
                ))}
            </div>
            
            <button
              onClick={() => handleWorldCup(null)}
              className="w-full py-2 bg-white text-gray-800 font-bold rounded-lg hover:bg-gray-100 text-sm sm:text-base"
            >
              Skip Enhancement
            </button>
          </div>
        </div>
      )}

      {/* Teleport Dialog */}
      {showTeleportDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-purple-600 text-white rounded-lg shadow-xl p-4 sm:p-6 max-w-lg w-full">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 text-center flex items-center justify-center gap-2">
              <Zap className="w-6 h-6 sm:w-8 sm:h-8" />
              TELEPORT!
            </h3>
            <p className="text-center mb-6 text-sm sm:text-base">Choose any space to teleport to!</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6 max-h-64 overflow-y-auto">
              {BOARD_SPACES.map(space => (
                <button
                  key={space.id}
                  onClick={() => handleTeleport(space.id)}
                  className={`p-2 text-white rounded text-left text-xs sm:text-sm ${space.color} hover:opacity-80`}
                >
                  {space.name}
                </button>
              ))}
            </div>
            
            <button
              onClick={() => {
                setShowTeleportDialog(false);
                if (turnEnded) {
                  setTimeout(() => endTurn(), 500);
                }
              }}
              className="w-full py-2 bg-white text-gray-800 font-bold rounded-lg hover:bg-gray-100 text-sm sm:text-base"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Game Over Screen */}
      {gameState === 'ended' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl p-6 sm:p-8 max-w-md w-full text-center">
            <Star className="w-12 h-12 sm:w-16 sm:h-16 text-yellow-500 mx-auto mb-4" />
            <h2 className="text-xl sm:text-2xl font-bold mb-4">Game Over!</h2>
            <p className="text-base sm:text-lg mb-6">
              {players.find(p => !p.bankrupt) && `Player ${players.find(p => !p.bankrupt).id + 1} Wins!`}
            </p>
            <button
              onClick={() => setGameState('setup')}
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-lg"
            >
              Play Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
