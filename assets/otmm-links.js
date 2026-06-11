/**
 * otmm-links.js — Apply link targets to markmap mind map nodes.
 *
 * Each mind map wrapper carries a data-link-target attribute set by the
 * shortcode renderer ("_blank" or "_self"). Markmap fetches its dependencies
 * from CDN and paints asynchronously, so links are not in the DOM at
 * DOMContentLoaded. We use a MutationObserver on each wrapper to catch
 * anchor tags as they appear and apply the correct target attribute.
 *
 * @package Outline_To_Mind_Map
 */
( function () {
    'use strict';

    /**
     * Set target (and rel for _blank) on every <a href> inside a wrapper.
     *
     * @param {HTMLElement} wrap
     */
    function applyTarget( wrap ) {
        var target = wrap.dataset.linkTarget || '_blank';
        wrap.querySelectorAll( 'a[href]' ).forEach( function ( a ) {
            a.setAttribute( 'target', target );
            if ( '_blank' === target ) {
                a.setAttribute( 'rel', 'noopener noreferrer' );
            } else {
                a.removeAttribute( 'rel' );
            }
        } );
    }

    /**
     * Attach a MutationObserver to a single mind map wrapper and apply
     * link targets immediately and whenever the subtree changes.
     *
     * @param {HTMLElement} wrap
     */
    function watchWrap( wrap ) {
        applyTarget( wrap ); // handle anything already in the DOM

        var observer = new MutationObserver( function () {
            applyTarget( wrap );
        } );
        observer.observe( wrap, { childList: true, subtree: true } );
    }

    function init() {
        document.querySelectorAll( '.otmm-wrap[data-link-target]' ).forEach( watchWrap );
    }

    if ( 'loading' === document.readyState ) {
        document.addEventListener( 'DOMContentLoaded', init );
    } else {
        init();
    }
} )();
