import React from 'react';
import ReactDOM from 'react-dom';
import ItensListarTarefas from './itens-lista-tarefas';
import Tarefa from '../models/tarefa.model';
import { render, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';

describe('Teste do componente que exibe um item da listagem de tarefas', () => {

    const nomeTarefa = 'Tarefa';
    const tarefa = new Tarefa(1, nomeTarefa, false);
    const tarefaConcluida = new Tarefa(2, nomeTarefa, true);

    it('deve renderizar o componente sem erros', () => {
        const div = document.createElement('div');
        ReactDOM.render(
            <ItensListarTarefas
                tarefas={[]}
                recarregrTarefas={() => false} />, div);
        ReactDOM.unmountComponentAtNode(div);
    });

    it('deve exibir a tarefa', () => {
        const { getByTestId } = render(
            <table>
                <tbody>
                    <ItensListarTarefas
                        tarefas={[tarefa]}
                        recarregrTarefas={() => false} />
                </tbody>
            </table>
        );
        expect(getByTestId('tarefa')).toHaveTextContent(nomeTarefa);
    });

    it('deve exibir uma tarefa concluída', () => {
        const { getByTestId } = render(
            <table>
                <tbody>
                    <ItensListarTarefas
                        tarefas={[tarefaConcluida]}
                        recarregrTarefas={() => false} />
                </tbody>
            </table>
        );
        expect(getByTestId('nome-tarefa')).toHaveStyle('text-decoration: line-throught');
    });
});