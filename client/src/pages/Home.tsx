import { useState, useRef, useEffect } from 'react';

/**
 * Design: Luxury Minimalism - Convite de Formatura 3D Interativo
 * 
 * FECHADO: Proporção 2048:1448 (1.414:1)
 * ABERTO: Proporção 4419:6250 (0.707:1)
 * 
 * Sem girar quando aberto
 */

export default function Home() {
  const [rotationX, setRotationX] = useState(0);
  const [rotationY, setRotationY] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const folhaRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    // Tentar reproduzir o áudio automaticamente
    if (audioRef.current) {
      audioRef.current.play().catch(() => {
        // Se falhar, o navegador provavelmente bloqueou a reprodução automática
        // O usuário pode clicar para iniciar
      });
    }
  }, []);

  const [baseRotationX, setBaseRotationX] = useState(0);
  const [baseRotationY, setBaseRotationY] = useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    // Se clicar na folha e não estiver aberto, abre
    if (folhaRef.current?.contains(e.target as Node) && !isOpen) {
      setIsOpen(true);
      return;
    }

    // Se estiver aberto, não permite girar
    if (isOpen) return;

    // Caso contrário, inicia rotação 3D
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    // Não gira quando aberto
    if (isOpen || !isDragging || !containerRef.current) return;

    const deltaX = e.clientX - dragStart.x;
    const deltaY = e.clientY - dragStart.y;

    const newRotationY = baseRotationY + deltaX * 0.5;
    setRotationY(newRotationY);

    const newRotationX = baseRotationX + deltaY * 0.3;
    setRotationX(newRotationX);
  };

  const handleMouseUp = () => {
    if (isDragging) {
      setBaseRotationX(rotationX);
      setBaseRotationY(rotationY);
    }
    setIsDragging(false);
  };



  const handleTouchStart = (e: React.TouchEvent) => {
    // Se tocar na folha e não estiver aberto, abre
    if (folhaRef.current?.contains(e.target as Node) && !isOpen) {
      setIsOpen(true);
      return;
    }

    // Se estiver aberto, não permite girar
    if (isOpen) return;

    setIsDragging(true);
    setDragStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    // Não gira quando aberto
    if (isOpen || !isDragging || !containerRef.current) return;

    const deltaX = e.touches[0].clientX - dragStart.x;
    const deltaY = e.touches[0].clientY - dragStart.y;

    const newRotationY = baseRotationY + deltaX * 0.5;
    setRotationY(newRotationY);

    const newRotationX = baseRotationX + deltaY * 0.3;
    setRotationX(newRotationX);
  };

  const handleTouchEnd = () => {
    if (isDragging) {
      setBaseRotationX(rotationX);
      setBaseRotationY(rotationY);
    }
    setIsDragging(false);
  };

  const fecharConvite = () => {
    setRotationX(0);
    setRotationY(0);
    setBaseRotationX(0);
    setBaseRotationY(0);
    setIsOpen(false);
  };

  // Proporção dinâmica: fechado 2048:1448, aberto 4419:6250
  const aspectRatio = isOpen ? '4419 / 6250' : '2048 / 1448';

  return (
    <div
      ref={containerRef}
      className="min-h-screen flex flex-col items-center justify-center overflow-hidden relative"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      style={{ 
        perspective: isOpen ? 'none' : '1500px',
        background: 'linear-gradient(135deg, #001a4d 0%, #0a2e6d 50%, #001a4d 100%)',
      }}
    >
      {/* Foco de Luz Radial */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '900px',
          height: '900px',
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, rgba(212, 175, 55, 0.05) 30%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Padrão de Fundo Sutil */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(45deg, transparent 48%, rgba(212, 175, 55, 0.03) 49%, rgba(212, 175, 55, 0.03) 51%, transparent 52%),
            linear-gradient(-45deg, transparent 48%, rgba(212, 175, 55, 0.03) 49%, rgba(212, 175, 55, 0.03) 51%, transparent 52%)
          `,
          backgroundSize: '100px 100px',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Container 3D para a folha */}
      <div
        style={{
          transformStyle: 'preserve-3d',
          transform: isOpen ? 'none' : `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`,
          transition: isDragging ? 'none' : 'transform 0.5s cubic-bezier(0.23, 1, 0.320, 1)',
          zIndex: 10,
        }}
      >
        {/* FOLHA - Proporção dinâmica */}
        <div
          ref={folhaRef}
          style={{
            width: isOpen ? 'clamp(250px, 80vw, 400px)' : 'clamp(300px, 85vw, 600px)',
            aspectRatio: aspectRatio,
            position: 'relative',
            boxShadow: `0 20px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(212, 175, 55, 0.3)`,
            transformStyle: 'preserve-3d',
            cursor: !isOpen ? 'pointer' : 'default',
            transition: isDragging ? 'none' : 'width 0.5s cubic-bezier(0.23, 1, 0.320, 1)',
          }}
        >
          {/* Frente - 1.jpg (visível quando fechado) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: "url('/convite-frente.jpg')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              backfaceVisibility: 'hidden',
              opacity: !isOpen ? 1 : 0,
              transition: isDragging ? 'none' : 'opacity 0.5s ease',
              pointerEvents: 'none',
            }}
          />

          {/* Verso - 2.jpg (visível quando fechado, girado) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: "url('/convite-verso.jpg')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              opacity: !isOpen ? 1 : 0,
              transition: isDragging ? 'none' : 'opacity 0.5s ease',
              pointerEvents: 'none',
            }}
          />

          {/* Interior - 2k.jpg (visível quando aberto) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'url(https://files.manuscdn.com/user_upload_by_module/session_file/310519663113278778/NNXNcmhzZeTkdoyy.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              opacity: isOpen ? 1 : 0,
              transition: isDragging ? 'none' : 'opacity 0.5s ease',
              pointerEvents: 'none',
            }}
          />
        </div>
      </div>

      {/* Botão Fechar */}
      {isOpen && (
        <button
          onClick={fecharConvite}
          style={{
            position: 'fixed',
            top: '40px',
            right: '40px',
            background: 'rgba(212, 175, 55, 0.9)',
            color: '#001a4d',
            border: 'none',
            padding: '12px 24px',
            borderRadius: '4px',
            fontFamily: "'Poppins', sans-serif",
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            zIndex: 60,
            transition: 'all 0.3s ease',
            animation: 'fadeIn 0.3s ease-out',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(212, 175, 55, 1)';
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(212, 175, 55, 0.9)';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          Fechar
        </button>
      )}

      {/* Instruções */}
      {!isOpen && (
        <div
          style={{
            position: 'absolute',
            bottom: '40px',
            left: '50%',
            transform: 'translateX(-50%)',
            textAlign: 'center',
            color: 'rgba(212, 175, 55, 0.8)',
            fontFamily: "'Poppins', sans-serif",
            fontSize: '14px',
            letterSpacing: '1px',
            textTransform: 'uppercase',
            animation: 'pulse-text 2s ease-in-out infinite',
            zIndex: 10,
            pointerEvents: 'none',
          }}
        >
          Clique para abrir • Arraste para girar
        </div>
      )}

      {/* Áudio de fundo */}
      <audio
        ref={audioRef}
        src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663113278778/WSzJkYGjuRapaPMT.mp3"
        loop
        style={{ display: 'none' }}
      />

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse-text {
          0%, 100% {
            opacity: 0.8;
          }
          50% {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
