const Medicao = require('../models/Medicao');

// POST: Criar e calcular uma nova medição
exports.criarMedicao = async (req, res) => {
  try {
    const { mesAno, leituraAnterior, leituraAtual, tarifa } = req.body;

    // 1. Validações básicas
    if (!mesAno || leituraAnterior === undefined || leituraAtual === undefined || !tarifa) {
      return res.status(400).json({ 
        mensagem: 'Todos os campos (mesAno, leituraAnterior, leituraAtual, tarifa) são obrigatórios.' 
      });
    }

    if (leituraAtual < leituraAnterior) {
      return res.status(400).json({ 
        mensagem: 'A leitura atual não pode ser menor que a leitura anterior.' 
      });
    }

    // 2. Cálculo do consumo
    const consumoKwh = leituraAtual - leituraAnterior;
    
    // 3. Cálculo do valor total (arredondado para 2 casas decimais)
    const valorTotal = parseFloat((consumoKwh * tarifa).toFixed(2));

    // 4. Salvar no banco de dados
    const novaMedicao = new Medicao({
      mesAno,
      leituraAnterior,
      leituraAtual,
      consumoKwh,
      valorTotal
    });

    await novaMedicao.save();

    return res.status(201).json({
      mensagem: 'Medição calculada e salva com sucesso!',
      dados: novaMedicao
    });

  } catch (error) {
    return res.status(500).json({ 
      mensagem: 'Erro interno no servidor.', 
      erro: error.message 
    });
  }
};

// GET: Listar todas as medições cadastradas
exports.listarMedicoes = async (req, res) => {
  try {
    const medicoes = await Medicao.find().sort({ dataCadastro: -1 });
    return res.status(200).json(medicoes);
  } catch (error) {
    return res.status(500).json({ 
      mensagem: 'Erro ao buscar as medições.', 
      erro: error.message 
    });
  }
};