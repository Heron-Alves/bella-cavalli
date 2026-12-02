import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PROCEDIMENTOS } from '../../core/data/procedimentos.data';

@Component({
  selector: 'app-agendamento',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './agendamento.html',
  styleUrl: './agendamento.scss',
})
export class Agendamento {

  // =========================================
  // ETAPAS DO AGENDAMENTO
  // =========================================

  readonly etapaAtual = signal(1);

  readonly etapas = [
    'Procedimento',
    'Horário',
    'Seus dados',
    'Resumo',
  ];

  // =========================================
  // PROCEDIMENTOS E HORÁRIOS
  // =========================================

  readonly procedimentos = PROCEDIMENTOS;

  readonly horarios = [
    '09:00',
    '10:00',
    '11:00',
    '14:00',
    '15:00',
    '16:00',
  ];

  readonly horarioSelecionado = signal<string | null>(null);

  // =========================================
  // DADOS DO AGENDAMENTO
  // =========================================

  procedimentoSelecionado = '';
  dataSelecionada = '';

  // =========================================
  // DADOS DA CLIENTE
  // =========================================

  nomeCliente = '';
  telefoneCliente = '';
  observacoes = '';

  // =========================================
  // CONTROLE DE NAVEGAÇÃO
  // =========================================

  avancarEtapa(): void {
    const etapa = this.etapaAtual();

    switch (etapa) {
      case 1:
        if (this.procedimentoValido) {
          this.etapaAtual.set(2);
        }
        break;

      case 2:
        if (this.dataHorarioValidos) {
          this.etapaAtual.set(3);
        }
        break;

      case 3:
        if (this.formularioValido) {
          this.etapaAtual.set(4);
        }
        break;
    }
  }

  voltarEtapa(): void {
    this.etapaAtual.update(
      etapa => Math.max(1, etapa - 1)
    );
  }

  // =========================================
  // SELEÇÃO DO PROCEDIMENTO
  // =========================================

  selecionarProcedimento(nome: string): void {
    if (this.procedimentoSelecionado !== nome) {
      this.procedimentoSelecionado = nome;
      this.horarioSelecionado.set(null);
    }

    if (this.procedimentoValido) {
      this.avancarEtapa();
    }
  }

  // =========================================
  // CONTROLE DE DATAS
  // =========================================

  get dataMinima(): string {
    return this.obterDataLocal();
  }

  private obterDataLocal(): string {
    const hoje = new Date();

    const ano = hoje.getFullYear();
    const mes = String(
      hoje.getMonth() + 1
    ).padStart(2, '0');

    const dia = String(
      hoje.getDate()
    ).padStart(2, '0');

    return `${ano}-${mes}-${dia}`;
  }

  formatarData(data: string): string {
    if (!data) return '';

    const [ano, mes, dia] = data.split('-');

    return `${dia}/${mes}/${ano}`;
  }

  alterarData(data: string): void {
    if (this.dataSelecionada !== data) {
      this.dataSelecionada = data;
      this.horarioSelecionado.set(null);
    }
  }

  // =========================================
  // CONTROLE DE HORÁRIOS
  // =========================================

  selecionarHorario(horario: string): void {
    if (!this.horarioDisponivel(horario)) {
      return;
    }

    this.horarioSelecionado.set(horario);

    this.avancarEtapa();
  }

  horarioDisponivel(horario: string): boolean {
    if (
      !this.procedimentoValido ||
      !this.dataSelecionada ||
      !this.horarios.includes(horario)
    ) {
      return false;
    }

    const hoje = this.obterDataLocal();

    if (this.dataSelecionada < hoje) {
      return false;
    }

    if (this.dataSelecionada > hoje) {
      return true;
    }

    const agora = new Date();

    const [horas, minutos] =
      horario.split(':').map(Number);

    const horarioEscolhido = new Date();

    horarioEscolhido.setHours(
      horas,
      minutos,
      0,
      0
    );

    return (
      horarioEscolhido.getTime() > agora.getTime()
    );
  }

  // =========================================
  // MÁSCARA DE TELEFONE
  // =========================================

  formatarTelefone(valor: string): void {
    const numeros = valor
      .replace(/\D/g, '')
      .slice(0, 11);

    if (numeros.length <= 2) {
      this.telefoneCliente =
        numeros ? `(${numeros}` : '';

    } else if (numeros.length <= 6) {
      this.telefoneCliente =
        `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`;

    } else if (numeros.length <= 10) {
      this.telefoneCliente =
        `(${numeros.slice(0, 2)}) ${numeros.slice(2, 6)}-${numeros.slice(6)}`;

    } else {
      this.telefoneCliente =
        `(${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`;
    }
  }

  // =========================================
  // VALIDAÇÕES
  // =========================================

  get procedimentoValido(): boolean {
    return this.procedimentos.some(
      procedimento =>
        procedimento.nome === this.procedimentoSelecionado
    );
  }

  get dataHorarioValidos(): boolean {
    const horario = this.horarioSelecionado();

    return (
      !!this.dataSelecionada &&
      !!horario &&
      this.horarioDisponivel(horario)
    );
  }

  get dadosClienteValidos(): boolean {
    const nome = this.nomeCliente.trim();

    const telefone = this.telefoneCliente
      .replace(/\D/g, '');

    return (
      nome.length >= 3 &&
      telefone.length === 11
    );
  }

  get formularioValido(): boolean {
    return (
      this.procedimentoValido &&
      this.dataHorarioValidos &&
      this.dadosClienteValidos
    );
  }
}