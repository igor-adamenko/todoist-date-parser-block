// ==UserScript==
// @name         Todoist Date Parser Block
// @namespace    https://todoist.com/
// @version      1.0
// @description  It just removes date enhancement from 7xx update.
// @author       Igor Adamenko (igoradamenko.com)
// @downloadURL  https://github.com/igoradamenko/todoist-date-parser-block/raw/master/todoist-date-parser-block.user.js
// @include 	 http*://*todoist.com/app*
// ==/UserScript==

/*
*	more info: http://www.w3.org/TR/dom/#mutation-observers
*/

function observeElementByClass(className, func) {
	function mutationHandler(mutationRecords) {
		mutationRecords.forEach(function(m) {
			if (m.type == 'childList' && m.addedNodes.length) {
				for (var i = m.addedNodes.length - 1; i >= 0; i--) {
					checkClass(m.addedNodes[i]);
				}
			}
		});
	}

	function checkClass(node) {
		if (node.nodeType === 1 && node.classList.contains(className)) {
			func(node);
		}
	} 

	var observer = new window.MutationObserver(mutationHandler),
		config = {
			childList: true,
			subtree: true
		};

	observer.observe(document, config);
}

function clickToNode(node) {
	node.click();
}

observeElementByClass('t_date', clickToNode);
