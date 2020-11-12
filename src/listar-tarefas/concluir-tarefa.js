import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { propTypes } from 'react-bootstrap/esm/Image';
import { Button, Modal } from 'bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClipboardCheck } from '@fortawesome/free-solid-svg-icons';

function ConcluirTarefa(prop) {

    const [exibirModal, setExibirModal] = useState(false);

    function handleAbrirModal(event) {
        event.preventDefault();
        setExibirModal(true);
    };

    function handleFecharModal() {
        setExibirModal(false);
    };

    function handleConcluirTarefa(event) {
        event.preventDefault();
        const tarefasDb = localStorage['tarefas'];
        let tarefas = tarefasDb ? JSON.parse(tarefasDb) : [];
        tarefas = tarefas.map(tarefa => {
            if (tarefa.id === propTypes.tarefa.id) {
                tarefa.concluida = true;
            };
            return tarefa;
        });
        localStorage['tarefas'] =JSON.stringify(tarefas);
        setExibirModal(false);
        propTypes.recarregarTarefas(true);
    };

    return (
        <span className={propTypes.className}>
            <Button className="btn-sm"
                onClick={handleAbrirModal}
                data-testeid="modal">
                <FontAwesomeIcon icon={faClipboardCheck} />
            </Button>
            <Modal show={exibirModal}
                onHide={handleFecharModal}
                data-testeid="modal">
                <Modal.Header closeButton>
                    <Modal.Title>Concluir tarefa</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    Deseja realmente concluir a seguinte tarefa?
                    <br />
                    <strong>{propTypes.tarefa.nome}</strong>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="primary"
                        onClick={handleConcluirTarefa}
                        data-testid="btn-concluir">
                        Sim
                    </Button>
                    <Button variant="light"
                        onClick={handleFecharModal}
                        data-testid="btn-fechar-modal">
                        Não
                    </Button>
                </Modal.Footer>
            </Modal>
        </span>
    );
};

ConcluirTarefa.prototype = {
    tarefa: PropTypes.object.isRequired,
    recarregarTarefas: PropTypes.func.isRequired,
    className: PropTypes.string.isRequired
};

export default ConcluirTarefa;