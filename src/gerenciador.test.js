import React from 'react';
import ReactDOM from 'react-dom'; 
import { render, screen } from '@testing-library/react';
import GerenciadorTarefas from './gerenciador';

it('deve renderizar o projeto sem erros', () => {
  const div = document.createElement('div');
  ReactDOM.render(<GerenciadorTarefas />, div);
  ReactDOM.unmountComponentAtNode(div);
});
