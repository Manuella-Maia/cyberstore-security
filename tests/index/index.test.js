import { existsSync } from 'node:fs';
import { screen, waitFor, within } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import htmlInicio from '../../index.html?raw';

beforeEach(() => {
    // Cada caso começa na home com uma sessão ativa.
    sessionStorage.setItem('cadastrado', 'OK');
    window.history.replaceState(null, '', '/index.html');
    const pagina = new DOMParser().parseFromString(htmlInicio, 'text/html');
    document.head.innerHTML = pagina.head.innerHTML;
    document.body.innerHTML = pagina.body.innerHTML;
});

describe('Renderização dos componentes da home', () => {
    it('INDEX-01 — exibe o título da aba, a marca e a página atual no menu', () => {
        expect(document.title).toBe('Início | CyberStore Security');
        const cabecalho = within(screen.getByRole('banner'));
        const menu = cabecalho.getByRole('navigation', { name: 'Principal' });

        expect(cabecalho.getByRole('link', { name: 'CyberStore Security' })).toBeDefined();
        const paginaAtual = within(menu).getByRole('link', { current: 'page' });
        expect(paginaAtual.textContent.trim()).toBe('Início');
    });

    it('INDEX-02 — apresenta o projeto e a chamada para o catálogo de malwares', () => {
        const principal = within(screen.getByRole('main'));
        const titulo = principal.getByRole('heading', { level: 1, name: 'CyberStore Security' });
        const apresentacao = within(titulo.closest('section'));

        expect(apresentacao.getByText(/ameaças digitais.*proteger informações/i)).toBeDefined();
        expect(apresentacao.getByRole('link', { name: 'Ver tipos de malware' })).toBeDefined();
    });

    it('INDEX-03 — associa cada princípio da segurança da informação à sua descrição', () => {
        const secao = screen.getByRole('region', { name: 'Princípios da segurança da informação' });
        const principios = [
            ['Confidencialidade', /proteger informações contra acesso não autorizado/i],
            ['Integridade', /exatidão e a consistência dos dados/i],
            ['Disponibilidade', /informações e serviços acessíveis quando necessários/i],
        ];

        expect(within(secao).getAllByRole('article')).toHaveLength(principios.length);
        for (const [nome, descricao] of principios) {
            const titulo = within(secao).getByRole('heading', { level: 3, name: nome });
            const cartao = within(titulo.closest('article'));
            expect(cartao.getByText(descricao)).toBeDefined();
        }
    });

    it('INDEX-04 — identifica o projeto, o SENAI e o caráter educativo no rodapé', () => {
        const rodape = screen.getByRole('contentinfo').textContent;

        expect(rodape).toContain('CyberStore Security');
        expect(rodape).toContain('SENAI — Missão CyberDev');
        expect(rodape).toMatch(/protótipo educativo/i);
    });
});

describe('Navegação pelos links da home', () => {
    it.each([
        ['INDEX-05', 'CyberStore Security', 'index.html', 'banner'],
        ['INDEX-06', 'Início', 'index.html', 'navigation'],
        ['INDEX-07', 'Malwares', 'malware.html', 'navigation'],
        ['INDEX-08', 'Tabela de Ameaças', 'ameacas.html', 'navigation'],
        ['INDEX-09', 'Gestão de Riscos', 'gestao-riscos.html', 'navigation'],
        ['INDEX-10', 'Privacidade', 'privacidade.html', 'navigation'],
        ['INDEX-11', 'Ver tipos de malware', 'malware.html', 'main'],
    ])('%s — “%s” aponta para %s', (_caso, nome, destino, regiao) => {
        const link = within(screen.getByRole(regiao)).getByRole('link', { name: nome });

        expect(link.href).toBe(new URL(destino, document.baseURI).href);
        expect(existsSync(destino)).toBe(true);
    });

    it('INDEX-12 — Tab alcança o atalho e Enter leva ao conteúdo principal', async () => {
        const usuario = userEvent.setup();
        const atalho = screen.getByRole('link', { name: 'Ir para o conteúdo' });

        await usuario.tab();

        expect(document.activeElement).toBe(atalho);
        expect(atalho.getAttribute('href')).toBe('#conteudo');
        expect(document.getElementById('conteudo')).toBe(screen.getByRole('main'));

        await usuario.keyboard('{Enter}');
        await waitFor(() => expect(window.location.hash).toBe('#conteudo'));
    });
});
