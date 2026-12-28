/*
	Let Me Help You — main.js
	Based on Phantom by HTML5 UP (html5up.net | @ajlkn)
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)

	Customizations:
	  - "Ask a question" form posts to a Google Form (anonymous, no login needed).
	  - Success feedback shown as a centered popup.
	  - The old WhatsApp-only submit handler has been removed.
*/

(function($) {

	var	$window = $(window),
		$body = $('body');

	// Breakpoints.
		breakpoints({
			xlarge:   [ '1281px',  '1680px' ],
			large:    [ '981px',   '1280px' ],
			medium:   [ '737px',   '980px'  ],
			small:    [ '481px',   '736px'  ],
			xsmall:   [ '361px',   '480px'  ],
			xxsmall:  [ null,      '360px'  ]
		});

	// Play initial animations on page load.
		$window.on('load', function() {
			window.setTimeout(function() {
				$body.removeClass('is-preload');
			}, 100);
		});

	// Touch?
		if (browser.mobile)
			$body.addClass('is-touch');

	// =====================================================================
	// Google Form submission for "Ask a question"
	// =====================================================================
		var GOOGLE_FORM_ACTION = "https://docs.google.com/forms/d/e/1FAIpQLSdIWV-dvmKFAaNWR7zqIIdqoKnRBY9IPle-ncqfFGA9-lsB7g/formResponse";

		var GOOGLE_FORM_ENTRY = {
			name:     "entry.2019521249",
			email:    "entry.511462318",
			contact:  "entry.1062661247",
			topic:    "entry.963978212",
			question: "entry.564664678"
		};

		// Hidden iframe so submission doesn't navigate away.
			$body.append('<iframe name="gf-hidden" id="gf-hidden" style="display:none;"></iframe>');

	// Success popup for "Ask a question"
		function showQuestionPopup() {

			// Remove any existing popup
				$(".q-popup-overlay").remove();

			var $overlay = $(
				'<div class="q-popup-overlay" role="dialog" aria-modal="true" aria-labelledby="q-popup-title">' +
					'<div class="q-popup">' +
						'<div class="q-popup-icon">&#10003;</div>' +
						'<h3 id="q-popup-title">Question received!</h3>' +
						'<p>Your question has been added to the FAQ page.<br>The author will reply within a day.</p>' +
						'<button type="button">OK</button>' +
					'</div>' +
				'</div>'
			);

			$overlay.find("button").on("click", function() { $overlay.remove(); });
			$overlay.on("click", function(e) { if (e.target === this) $overlay.remove(); });

			$(document).on("keydown.qpopup", function(e) {
				if (e.keyCode === 27) {
					$overlay.remove();
					$(document).off("keydown.qpopup");
				}
			});

			$body.append($overlay);

			// Auto-dismiss after 4.5 seconds
				window.setTimeout(function() { $overlay.remove(); }, 4500);

		}

		$( "#questions" ).submit(function( event ) {

			event.preventDefault();

			var $form   = $(this),
				name    = ( $("#name").val()    || "" ).trim(),
				email   = ( $("#email").val()   || "" ).trim(),
				contact = ( $("#contact").val() || "" ).trim(),
				topic   = ( $("#qtitle").val()  || "" ).trim(),
				qmsg    = ( $("#qmessage").val()|| "" ).trim();

			// Basic validation (Topic + Question are required in the form markup).
				if (!topic || !qmsg)
					return;

			// Build a temporary Google Form post targeting the hidden iframe.
				var $gf = $('<form>', {
					action: GOOGLE_FORM_ACTION,
					method: "POST",
					target: "gf-hidden"
				}).append(
					$('<input>', { type: "hidden", name: GOOGLE_FORM_ENTRY.name,     value: name    }),
					$('<input>', { type: "hidden", name: GOOGLE_FORM_ENTRY.email,    value: email   }),
					$('<input>', { type: "hidden", name: GOOGLE_FORM_ENTRY.contact,  value: contact }),
					$('<input>', { type: "hidden", name: GOOGLE_FORM_ENTRY.topic,    value: topic   }),
					$('<input>', { type: "hidden", name: GOOGLE_FORM_ENTRY.question, value: qmsg    })
				).appendTo($body);

				$gf.submit();
				$gf.remove();

			// User feedback.
				showQuestionPopup();

			// Reset form fields.
				$form[0].reset();

		});

	// =====================================================================
	// Auto-resizing textareas (unchanged from template)
	// =====================================================================
		var $form = $('form');

		$form.find('textarea').each(function() {

			var $this = $(this),
				$wrapper = $('<div class="textarea-wrapper"></div>'),
				$submits = $this.find('input[type="submit"]');

			$this
				.wrap($wrapper)
				.attr('rows', 1)
				.css('overflow', 'hidden')
				.css('resize', 'none')
				.on('keydown', function(event) {

					if (event.keyCode == 13
					&&	event.ctrlKey) {

						event.preventDefault();
						event.stopPropagation();

						$(this).blur();

					}

				})
				.on('blur focus', function() {
					$this.val($.trim($this.val()));
				})
				.on('input blur focus --init', function() {

					$wrapper
						.css('height', $this.height());

					$this
						.css('height', 'auto')
						.css('height', $this.prop('scrollHeight') + 'px');

				})
				.on('keyup', function(event) {

					if (event.keyCode == 9)
						$this
							.select();

				})
				.triggerHandler('--init');

			// Fix.
				if (browser.name == 'ie'
				||	browser.mobile)
					$this
						.css('max-height', '10em')
						.css('overflow-y', 'auto');

		});

	// =====================================================================
	// Menu (unchanged from template)
	// =====================================================================
		var $menu = $('#menu');

		$menu.wrapInner('<div class="inner"></div>');

		$menu._locked = false;

		$menu._lock = function() {

			if ($menu._locked)
				return false;

			$menu._locked = true;

			window.setTimeout(function() {
				$menu._locked = false;
			}, 350);

			return true;

		};

		$menu._show = function() {

			if ($menu._lock())
				$body.addClass('is-menu-visible');

		};

		$menu._hide = function() {

			if ($menu._lock())
				$body.removeClass('is-menu-visible');

		};

		$menu._toggle = function() {

			if ($menu._lock())
				$body.toggleClass('is-menu-visible');

		};

		$menu
			.appendTo($body)
			.on('click', function(event) {
				event.stopPropagation();
			})
			.on('click', 'a', function(event) {

				var href = $(this).attr('href');

				event.preventDefault();
				event.stopPropagation();

				// Hide.
					$menu._hide();

				// Redirect.
					if (href == '#menu')
						return;

					window.setTimeout(function() {
						window.location.href = href;
					}, 350);

			})
			.append('<a class="close" href="#menu">Close</a>');

		$body
			.on('click', 'a[href="#menu"]', function(event) {

				event.stopPropagation();
				event.preventDefault();

				// Toggle.
					$menu._toggle();

			})
			.on('click', function(event) {

				// Hide.
					$menu._hide();

			})
			.on('keydown', function(event) {

				// Hide on escape.
					if (event.keyCode == 27)
						$menu._hide();

			});

})(jQuery);