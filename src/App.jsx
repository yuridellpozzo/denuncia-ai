import React, { useState } from 'react';

export default function App() {
  // Controle de Navegação das Telas do Wireframe: 'home' | 'formulario' | 'confirmacao'
  const [telaAtual, setTelaAtual] = useState('home');
  
  // Estados do Formulário
  const [tipoIdentificacao, setTipoIdentificacao] = useState('anonimo');
  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [bairro, setBairro] = useState('');
  const [referencia, setReferencia] = useState('');
  const [tipoLixo, setTipoLixo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [riscos, setRiscos] = useState([]);
  const [foto, setFoto] = useState(null);

  // Estado para armazenar o último protocolo gerado
  const [ultimoProtocolo, setUltimoProtocolo] = useState(null);

  // Opções de bairros de Cuiabá
  const bairrosCuiaba = ["Centro América", "CPA", "Dom Aquino", "Duque de Caxias", "Pedra 90", "Porto", "Tijucal", "Outro Bairro"];

  const handleRiscoChange = (e) => {
    const { value, checked } = e.target;
    setRiscos(checked ? [...riscos, value] : riesgos.filter(r => r !== value));
  };

  const handleFotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFoto(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const protocoloGerado = Math.floor(100000 + Math.random() * 900000);
    setUltimoProtocolo(protocoloGerado);
    
    // Avança para a tela de confirmação do wireframe
    setTelaAtual('confirmacao');
  };

  const voltarParaInicio = () => {
    // Reseta o formulário e volta para a Home
    setNome(''); setWhatsapp(''); setBairro(''); setReferencia(''); setTipoLixo(''); setDescricao(''); setRiscos([]); setFoto(null);
    setTelaAtual('home');
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 font-sans flex flex-col justify-between max-w-md mx-auto shadow-2xl border-x border-gray-200">
      
      {/* HEADER FIXO */}
      <header className="bg-green-600 text-white p-4 shadow-md text-center">
        <h1 className="text-xl font-bold tracking-tight">Denuncia.Aí</h1>
        <p className="text-xs text-green-100">Educação Ambiental & ODS — Cuiabá</p>
      </header>

      {/* CONTEÚDO DINÂMICO BASEADO NO WIREFRAME */}
      <main className="flex-1 p-4 overflow-y-auto">
        
        {/* TELA 1: HOME (Exibe relatos próximos no mapa) */}
        {telaAtual === 'home' && (
          <div className="space-y-4 animate-fade-in">
            <div className="text-center py-4">
              <span className="text-4xl">📢</span>
              <h2 className="text-lg font-bold mt-2">Gostaria de reportar um descarte irregular?</h2>
              <p className="text-xs text-gray-500">Ajude Cuiabá a alcançar as metas da ONU.</p>
            </div>

            <button onClick={() => setTelaAtual('formulario')} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-xl shadow-md transition text-sm">
              + Nova Denúncia
            </button>

            {/* Simulação do Mapa do Wireframe */}
            <div className="border border-gray-300 rounded-xl overflow-hidden bg-blue-50 h-56 relative flex items-center justify-center">
              <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#22c55e_1px,transparent_1px)] [background-size:16px_16px]"></div>
              <div className="text-center z-10 p-4">
                <span className="text-2xl text-green-600">📍</span>
                <p className="text-xs font-semibold text-gray-600 mt-1">Mapa de Cuiabá (Simulado)</p>
                <p className="text-[10px] text-gray-400">Exibindo relatos próximos no seu bairro</p>
              </div>
              {/* Pins simulados */}
              <span className="absolute top-12 left-20 text-xl animate-bounce">📍</span>
              <span className="absolute bottom-16 right-24 text-xl animate-bounce delay-200">📍</span>
            </div>
          </div>
        )}

        {/* TELA 2: FORMULÁRIO */}
        {telaAtual === 'formulario' && (
          <form onSubmit={handleSubmit} className="space-y-4 bg-white p-4 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-base font-bold text-green-700 border-b pb-2">📋 Detalhes da Ocorrência</h2>
            
            {/* Upload de Imagem no topo como no Wireframe */}
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center bg-gray-50 relative">
              {foto ? (
                <div className="space-y-2">
                  <img src={foto} className="w-full h-32 object-cover rounded-lg" alt="Preview" />
                  <p className="text-[10px] text-green-600 font-bold">✓ Imagem adicionada</p>
                </div>
              ) : (
                <label className="cursor-pointer block">
                  <span className="text-2xl block">📷</span>
                  <span className="text-xs font-semibold text-gray-600 block mt-1">Adicionar Foto</span>
                  <input type="file" accept="image/*" onChange={handleFotoChange} className="hidden" />
                </label>
              )}
            </div>

            {/* Tipo de Envio */}
            <div className="flex justify-around bg-gray-50 p-2 rounded-lg text-xs font-medium">
              <label className="flex items-center gap-1 cursor-pointer">
                <input type="radio" checked={tipoIdentificacao === 'anonimo'} onChange={() => setTipoIdentificacao('anonimo')} className="text-green-600" /> Anônimo
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input type="radio" checked={tipoIdentificacao === 'identificado'} onChange={() => setTipoIdentificacao('identificado')} className="text-green-600" /> Identificado
              </label>
            </div>

            {tipoIdentificacao === 'identificado' && (
              <div className="grid grid-cols-2 gap-2 bg-gray-50 p-2 rounded-lg text-xs">
                <input type="text" placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} className="p-2 border rounded bg-white" />
                <input type="text" placeholder="WhatsApp" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} className="p-2 border rounded bg-white" />
              </div>
            )}

            {/* Localização */}
            <div className="space-y-2">
              <select required value={bairro} onChange={(e) => setBairro(e.target.value)} className="w-full p-2 border rounded text-xs bg-white">
                <option value="">Selecione o Bairro...</option>
                {bairrosCuiaba.map((b, i) => <option key={i} value={b}>{b}</option>)}
              </select>
              <input type="text" required placeholder="Ponto de Referência" value={referencia} onChange={(e) => setReferencia(e.target.value)} className="w-full p-2 border rounded text-xs" />
            </div>

            {/* Tipo de Lixo */}
            <div>
              <select required value={tipoLixo} onChange={(e) => setTipoLixo(e.target.value)} className="w-full p-2 border rounded text-xs bg-white">
                <option value="">Tipo de Lixo...</option>
                <option value="Entulho">Entulho / Restos de Obra</option>
                <option value="Esgoto">Esgoto a Céu Aberto</option>
                <option value="Terreno Baldio">Terreno Baldio com Mato</option>
                <option value="Lixo Orgânico">Lixo Orgânico / Alimentos</option>
              </select>
            </div>

            {/* Riscos (Perguntas Rápidas Sim/Não do Wireframe adaptadas) */}
            <div className="bg-gray-50 p-3 rounded-lg space-y-2 text-xs">
              <p className="font-semibold text-gray-600">Presença de riscos graves?</p>
              <div className="grid grid-cols-2 gap-2">
                {['Foco de Dengue', 'Ratos / Pragas', 'Mau Cheiro', 'Perigo p/ Crianças'].map((r, i) => (
                  <label key={i} className="flex items-center gap-1.5 text-gray-700">
                    <input type="checkbox" value={r} onChange={handleRiscoChange} className="rounded text-green-600" /> {r}
                  </label>
                ))}
              </div>
            </div>

            <textarea required rows="2" placeholder="Descrição curta do problema..." value={descricao} onChange={(e) => setDescricao(e.target.value)} className="w-full p-2 border rounded text-xs"></textarea>

            <div className="flex gap-2">
              <button type="button" onClick={() => setTelaAtual('home')} className="w-1/3 bg-gray-200 text-gray-700 font-bold py-2.5 px-4 rounded-xl text-xs">Voltar</button>
              <button type="submit" className="w-2/3 bg-green-600 hover:bg-green-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs shadow-md">Enviar Denúncia</button>
            </div>
          </form>
        )}

        {/* TELA 3: CONFIRMAÇÃO */}
        {telaAtual === 'confirmacao' && (
          <div className="space-y-6 text-center py-6 bg-white p-5 rounded-xl shadow-sm border border-gray-200 animate-fade-in">
            <div>
              <span className="text-4xl text-green-500">🎉</span>
              <h2 className="text-lg font-bold text-green-700 mt-2">Denúncia enviada com sucesso!</h2>
              <p className="text-xs text-gray-500 mt-1">Obrigado por colaborar com a sustentabilidade urbana.</p>
            </div>

            <div className="bg-gray-50 p-3 rounded-lg border border-dashed border-gray-300">
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Número do Protocolo</p>
              <p className="text-xl font-mono font-bold text-gray-800">#{ultimoProtocolo}</p>
              <span className="inline-block mt-1 bg-yellow-100 text-yellow-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full">Aberto</span>
            </div>

            {/* Linha do Tempo do Status igual ao Wireframe */}
            <div className="space-y-2 pt-2">
              <p className="text-xs font-bold text-gray-600 text-left">Linha do tempo do status:</p>
              <div className="flex items-center justify-between text-[11px] text-gray-400 relative px-2">
                <div className="absolute top-2 left-4 right-4 h-0.5 bg-gray-200 -z-10"></div>
                <div className="flex flex-col items-center"><div className="w-4 h-4 rounded-full bg-green-600 text-white flex items-center justify-center text-[8px] font-bold">✓</div><span className="text-green-600 font-bold mt-1">Aberto</span></div>
                <div className="flex flex-col items-center"><div className="w-4 h-4 rounded-full bg-gray-300"></div><span className="mt-1">Em atendimento</span></div>
                <div className="flex flex-col items-center"><div className="w-4 h-4 rounded-full bg-gray-300"></div><span className="mt-1">Resolvido</span></div>
              </div>
            </div>

            <button onClick={voltarParaInicio} className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-3 px-4 rounded-xl text-xs shadow-md transition mt-4">
              Voltar para o Início
            </button>
          </div>
        )}

      </main>

      {/* FOOTER / ABAS DE NAVEGAÇÃO DO WIREFRAME */}
      <footer className="bg-white border-t border-gray-200 p-2 grid grid-cols-3 text-center text-gray-400 text-[10px]">
        <button onClick={voltarParaInicio} className={`flex flex-col items-center justify-center py-1 ${telaAtual === 'home' ? 'text-green-600 font-bold' : ''}`}><span>🏠</span>Início</button>
        <button onClick={() => setTelaAtual('formulario')} className={`flex flex-col items-center justify-center py-1 ${telaAtual === 'formulario' ? 'text-green-600 font-bold' : ''}`}><span>📝</span>Denunciar</button>
        <button onClick={() => alert('Simulação: Esta aba listaria o histórico do cidadão.')} className="flex flex-col items-center justify-center py-1 hover:text-green-600"><span>⚙️</span>Configurações</button>
      </footer>
    </div>
  );
}