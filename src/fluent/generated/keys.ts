import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '57deb3850f20c350078879e300d1b2d4': {
                        table: 'sys_scope_privilege'
                        id: '57deb3850f20c350078879e300d1b2d4'
                    }
                    '93de77450f20c350078879e300d1b2d4': {
                        table: 'sys_scope_privilege'
                        id: '93de77450f20c350078879e300d1b2d4'
                    }
                    '93deb3850f20c350078879e300d1b2c9': {
                        table: 'sys_scope_privilege'
                        id: '93deb3850f20c350078879e300d1b2c9'
                    }
                    'acl-doc-create': {
                        table: 'sys_security_acl'
                        id: '833586d59e5748bd92f747967dea8bd2'
                    }
                    'acl-doc-read': {
                        table: 'sys_security_acl'
                        id: '05262142ba1c4b85a7d67d1da9ada767'
                    }
                    'acl-doc-write': {
                        table: 'sys_security_acl'
                        id: '7c7bf9c495ca4072aa2c5312e783f36c'
                    }
                    'acl-find-create': {
                        table: 'sys_security_acl'
                        id: '879449111c09476394b223b8bfd4ceb9'
                    }
                    'acl-find-delete': {
                        table: 'sys_security_acl'
                        id: 'b14b4921a1dc4507b058cd43dc78b232'
                    }
                    'acl-find-read': {
                        table: 'sys_security_acl'
                        id: '562a1e502db64da185597a87b5a304d7'
                    }
                    'acl-find-write': {
                        table: 'sys_security_acl'
                        id: '35831322d99143e4876764506b733e7f'
                    }
                    'acl-req-create': {
                        table: 'sys_security_acl'
                        id: 'd22b35719d6f479a9109fb273915a96f'
                    }
                    'acl-req-delete': {
                        table: 'sys_security_acl'
                        id: '367a9628ef084d469a3d041f4c99ee7c'
                    }
                    'acl-req-read': {
                        table: 'sys_security_acl'
                        id: '59477ef57dda44cf93539c867cb6ed82'
                    }
                    'acl-req-write': {
                        table: 'sys_security_acl'
                        id: 'dd6d50d3e5784bd082b2d395c239ed11'
                    }
                    'acl-workspace-route': {
                        table: 'sys_security_acl'
                        id: '833e2906878e4e6e8280025a2d1f230e'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '94bec53cfe754b61a5945c7023459110'
                    }
                    'br-all-remediated': {
                        table: 'sys_script'
                        id: 'e2d2c15110f943858a32f37c462b30fc'
                    }
                    'br-auto-short-desc': {
                        table: 'sys_script'
                        id: '570c74839abe4d7f83b45f8ff3dc0a03'
                    }
                    'br-critical-finding': {
                        table: 'sys_script'
                        id: '03fef13ac42245e4a15033f50195d7cb'
                    }
                    'br-on-approval': {
                        table: 'sys_script'
                        id: '53a0a3e117804a7eae591163b9d9b524'
                    }
                    'br-on-final-approval': {
                        table: 'sys_script'
                        id: '015b25c8cce64dbda8f3b3095a1d898a'
                    }
                    'br-on-rejection': {
                        table: 'sys_script'
                        id: 'f0bacfdfa737444d91d93c4acfd3b77f'
                    }
                    'br-on-submission': {
                        table: 'sys_script'
                        id: '7e905e94275b4df99f5f4bf6eddae892'
                    }
                    'br-on-vendor-assigned': {
                        table: 'sys_script'
                        id: '48baf987b8aa4d1981128b1759331613'
                    }
                    'br-set-requestor': {
                        table: 'sys_script'
                        id: 'bf5f67bddee242b9b52c14d99cfcdd4f'
                    }
                    'doc-1-1': {
                        table: 'x_snc_security_t_1_document'
                        id: 'a1aa6fd6cdd14c0da1b60396bebd8e77'
                        deleted: true
                    }
                    'doc-1-2': {
                        table: 'x_snc_security_t_1_document'
                        id: '84eacc1decbd41e7b3bf06bf7fef8d6c'
                        deleted: true
                    }
                    'doc-2-1': {
                        table: 'x_snc_security_t_1_document'
                        id: '42720b82156e4057825af164d675ab92'
                    }
                    'doc-2-2': {
                        table: 'x_snc_security_t_1_document'
                        id: '0a78d103e5df48d1860f9b4fa21a2a2f'
                    }
                    'doc-2-3': {
                        table: 'x_snc_security_t_1_document'
                        id: 'bf470a505a7c4c5cb27cb32393be54ac'
                    }
                    'doc-3-1': {
                        table: 'x_snc_security_t_1_document'
                        id: '473b9a0aa84d4e66b1174554d1ebc57e'
                    }
                    'doc-3-2': {
                        table: 'x_snc_security_t_1_document'
                        id: 'c3e4a9680cbc4adbb945a3ad42b3aa8e'
                    }
                    'doc-3-3': {
                        table: 'x_snc_security_t_1_document'
                        id: '9c71556c44be4e72a0198b757e52831a'
                    }
                    'doc-4-1': {
                        table: 'x_snc_security_t_1_document'
                        id: 'b37530ed197d4645a22ddd84131114c9'
                    }
                    'doc-4-2': {
                        table: 'x_snc_security_t_1_document'
                        id: '8185df2ec9f044998f518556ca64ae8c'
                    }
                    'doc-4-3': {
                        table: 'x_snc_security_t_1_document'
                        id: '1808328903644f5280b62f6143cef752'
                    }
                    'doc-5-1': {
                        table: 'x_snc_security_t_1_document'
                        id: '5d6c05230a7248f5a94c3045bf01f5cc'
                    }
                    'doc-5-2': {
                        table: 'x_snc_security_t_1_document'
                        id: 'ab8c944bb92f4c73ba95cf4e87a9aa39'
                    }
                    'doc-6-1': {
                        table: 'x_snc_security_t_1_document'
                        id: 'b23e709156b449099349a15899d632b5'
                    }
                    'doc-6-2': {
                        table: 'x_snc_security_t_1_document'
                        id: '66346084bee64256bfc047d1371baccc'
                    }
                    'doc-6-3': {
                        table: 'x_snc_security_t_1_document'
                        id: '3ba989a1052d4fd88198c2fb35718528'
                    }
                    'doc-7-1': {
                        table: 'x_snc_security_t_1_document'
                        id: 'c7ba2f5bcfdb44feb562643ae9729dba'
                    }
                    'doc-7-2': {
                        table: 'x_snc_security_t_1_document'
                        id: '88133f73ee4b48a087b14dd623ecbad3'
                    }
                    'doc-8-1': {
                        table: 'x_snc_security_t_1_document'
                        id: '501d6759be3045c2a21a7dfe24a511f7'
                    }
                    'doc-8-2': {
                        table: 'x_snc_security_t_1_document'
                        id: 'cd84d2cfd52748fb8d3d910c31e938fe'
                        deleted: true
                    }
                    'find-12-1': {
                        table: 'x_snc_security_t_1_finding'
                        id: 'e81f804bb42d4247990bf86c4c379e29'
                    }
                    'find-12-2': {
                        table: 'x_snc_security_t_1_finding'
                        id: 'e2427f37d838422380f4f736b5f1dac0'
                    }
                    'find-12-3': {
                        table: 'x_snc_security_t_1_finding'
                        id: 'eabc6037af8c42e69e3d73b97beb780f'
                    }
                    'find-14-1': {
                        table: 'x_snc_security_t_1_finding'
                        id: '504bd72f2f7643b5af2da1e2bb1115c0'
                    }
                    'find-14-2': {
                        table: 'x_snc_security_t_1_finding'
                        id: 'bb6cb6d1db584a1f9b50af6e12893e7e'
                    }
                    'find-16-1': {
                        table: 'x_snc_security_t_1_finding'
                        id: '5096346d4c184d888220eb3286bb2d12'
                    }
                    'find-16-2': {
                        table: 'x_snc_security_t_1_finding'
                        id: 'b2722a14cd3d4562a2f079dbae432460'
                    }
                    'find-16-3': {
                        table: 'x_snc_security_t_1_finding'
                        id: '58a86bc2356e4fabaddf6c1b352bef2c'
                    }
                    'find-3-1': {
                        table: 'x_snc_security_t_1_finding'
                        id: '80fccf4e5aaa484982d956a424656d09'
                        deleted: true
                    }
                    'find-3-2': {
                        table: 'x_snc_security_t_1_finding'
                        id: '4baf817bd0be4afb97b6785480b2f880'
                        deleted: true
                    }
                    'find-3-3': {
                        table: 'x_snc_security_t_1_finding'
                        id: '6316c4d69dd241b49bdfb9eb16134453'
                        deleted: true
                    }
                    'find-4-1': {
                        table: 'x_snc_security_t_1_finding'
                        id: '891ddcbe3bd14ec9a84f794d43214a76'
                    }
                    'find-4-2': {
                        table: 'x_snc_security_t_1_finding'
                        id: '6e5d8996ccac4f1791b56cf3d1c26e99'
                    }
                    'find-4-3': {
                        table: 'x_snc_security_t_1_finding'
                        id: '393d18a676194a14bda2a3441bd4c2d6'
                    }
                    'find-4-4': {
                        table: 'x_snc_security_t_1_finding'
                        id: '64b91df643124ca28d44d103ca3ba7ff'
                    }
                    'find-5-1': {
                        table: 'x_snc_security_t_1_finding'
                        id: '8b443c8f321448f4a432a609a3bd045e'
                    }
                    'find-5-2': {
                        table: 'x_snc_security_t_1_finding'
                        id: 'f13b4d8258ff4128840c0d2ada1a172f'
                    }
                    'find-5-3': {
                        table: 'x_snc_security_t_1_finding'
                        id: '496178fc6eb4489f8051ea36a0e42d9e'
                    }
                    'find-5-4': {
                        table: 'x_snc_security_t_1_finding'
                        id: '56f697ffb3da4d64865c1cd6fefa0186'
                    }
                    'find-6-1': {
                        table: 'x_snc_security_t_1_finding'
                        id: 'e54fabdd51e24980979dd87b5eadc52b'
                    }
                    'find-6-2': {
                        table: 'x_snc_security_t_1_finding'
                        id: 'd10ada6feb864575941f1a1275ee0dce'
                    }
                    'find-6-3': {
                        table: 'x_snc_security_t_1_finding'
                        id: '13714eca96124645856c6affc6767918'
                    }
                    'find-7-1': {
                        table: 'x_snc_security_t_1_finding'
                        id: 'ae6bf0798b34446794b5a4e1010ecfd8'
                    }
                    'find-7-2': {
                        table: 'x_snc_security_t_1_finding'
                        id: '2b147c7687764e6a9edd3d51db315cee'
                    }
                    'find-7-3': {
                        table: 'x_snc_security_t_1_finding'
                        id: 'ff38598aa8d14fea907524fea5001001'
                    }
                    'find-9-1': {
                        table: 'x_snc_security_t_1_finding'
                        id: 'bce24837ad1849c3886409057ae01be5'
                    }
                    'find-9-2': {
                        table: 'x_snc_security_t_1_finding'
                        id: '62946226f4e04707b2a4bfc7a4b24a3a'
                    }
                    'find-9-3': {
                        table: 'x_snc_security_t_1_finding'
                        id: '33e80f023e8a457b9f13ea840d766d57'
                    }
                    'mod-documents': {
                        table: 'sys_app_module'
                        id: '81ea975e46ff4324a08a1eb510cce1b4'
                    }
                    'mod-findings': {
                        table: 'sys_app_module'
                        id: 'c5185e86ac8544e1aa3b2c80770b3704'
                    }
                    'mod-portal': {
                        table: 'sys_app_module'
                        id: '6ee5db313d53415093492c7915e1ee76'
                    }
                    'mod-requests': {
                        table: 'sys_app_module'
                        id: 'f11fee4f466e4c598a21890370005f39'
                    }
                    'mod-separator': {
                        table: 'sys_app_module'
                        id: '0e98cec908724bf5921db8e0fd3ddb8a'
                    }
                    'mod-workspace': {
                        table: 'sys_app_module'
                        id: '630caf7cd3e1452eaedc372d3a148fec'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '1ca6d65528f34d45a7f6997b55892711'
                    }
                    'req-1': {
                        table: 'x_snc_security_t_1_request'
                        id: 'f932bb522a8e4e89a1100553b59240e2'
                    }
                    'req-10': {
                        table: 'x_snc_security_t_1_request'
                        id: '17767f14a231407ebb79ea715336cd2b'
                    }
                    'req-11': {
                        table: 'x_snc_security_t_1_request'
                        id: '2cb2d19464244ca3a0e40f3046a4e678'
                    }
                    'req-12': {
                        table: 'x_snc_security_t_1_request'
                        id: 'f3a3402c0f3d49628e5175a732dead9b'
                    }
                    'req-13': {
                        table: 'x_snc_security_t_1_request'
                        id: '4a199bbbdf7a4da8be8fc967632693c0'
                    }
                    'req-14': {
                        table: 'x_snc_security_t_1_request'
                        id: 'be683f2ab46d4c29a272dea7cdc1bb89'
                    }
                    'req-15': {
                        table: 'x_snc_security_t_1_request'
                        id: 'a9f6214d6cb345d29d09b1cd4b2281f8'
                    }
                    'req-16': {
                        table: 'x_snc_security_t_1_request'
                        id: '1a031c4ddbf64f8293ff3fbba37c1184'
                    }
                    'req-2': {
                        table: 'x_snc_security_t_1_request'
                        id: '63d82d4c08a94bd29cb02d2f4529ca6e'
                    }
                    'req-3': {
                        table: 'x_snc_security_t_1_request'
                        id: '369460ea02bc4153bbc1405bff94400d'
                    }
                    'req-4': {
                        table: 'x_snc_security_t_1_request'
                        id: 'd49a1a669fc3439c8dca934033045433'
                    }
                    'req-5': {
                        table: 'x_snc_security_t_1_request'
                        id: 'ddec168bcff6451fb5261bedcb360aab'
                    }
                    'req-6': {
                        table: 'x_snc_security_t_1_request'
                        id: 'bf0353521ff34c3aa10524c0153a5d6c'
                    }
                    'req-7': {
                        table: 'x_snc_security_t_1_request'
                        id: '907fc8fc4c674ab3b53680dcbf65bd99'
                    }
                    'req-8': {
                        table: 'x_snc_security_t_1_request'
                        id: 'b3e586f45c134d6198b23919a1a918cb'
                    }
                    'req-9': {
                        table: 'x_snc_security_t_1_request'
                        id: 'ad63c0aa20814ad18c513049da00edbc'
                    }
                    'src_server_workflow-scripts_js': {
                        table: 'sys_module'
                        id: '3c9552919f9a47d6a3511f49a8d75caf'
                    }
                    'stm-cat-documents': {
                        table: 'sys_ux_list_category'
                        id: 'b890b35166f8460cab649ff4933ac6c8'
                    }
                    'stm-cat-findings': {
                        table: 'sys_ux_list_category'
                        id: '3f9711c481864657be7c55e9774b3aa5'
                    }
                    'stm-cat-requests': {
                        table: 'sys_ux_list_category'
                        id: '3bdc1fcca94642b9a9799c7ef93f90c2'
                    }
                    'stm-category': {
                        table: 'sys_app_category'
                        id: '41a90f72eddf452fbd9132937aaf1161'
                    }
                    'stm-dashboard': {
                        table: 'par_dashboard'
                        id: 'c300a7f3a9f54674b366dfe5cb0fa01a'
                    }
                    'stm-dashboard-overview-tab': {
                        table: 'par_dashboard_tab'
                        id: '52d43e81dde44a88b1e45579232fb931'
                    }
                    'stm-heading-approvals': {
                        table: 'par_dashboard_widget'
                        id: 'ab8ed973d5f045babe79b3ce84a88e0b'
                    }
                    'stm-heading-assessment': {
                        table: 'par_dashboard_widget'
                        id: '0915bb3349ed432f9b480bb1575a84f5'
                    }
                    'stm-heading-findings': {
                        table: 'par_dashboard_widget'
                        id: 'e9bfcf03ca5b4debb7832dd62cc7d9e2'
                    }
                    'stm-heading-process': {
                        table: 'par_dashboard_widget'
                        id: '72657eec11334e61861dd9a39bd2507e'
                    }
                    'stm-heading-remediation': {
                        table: 'par_dashboard_widget'
                        id: '40671119034345d198b5e6cbed98fdb4'
                    }
                    'stm-heading-sla': {
                        table: 'par_dashboard_widget'
                        id: 'd0c5e680996246ff81684332fabce473'
                    }
                    'stm-list-all-docs': {
                        table: 'sys_ux_list'
                        id: '0be3bd3a976e471c86ead16e2f4aed91'
                    }
                    'stm-list-all-docs-app': {
                        table: 'sys_ux_applicability_m2m_list'
                        id: 'e9805214cb694482acf48e1756be1ca1'
                    }
                    'stm-list-all-findings': {
                        table: 'sys_ux_list'
                        id: '7060b76b7d3b43af985775c71e735eaf'
                    }
                    'stm-list-all-findings-app': {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '45a6f0aa1e4b477b8f76e65aaa23ad7c'
                    }
                    'stm-list-all-requests': {
                        table: 'sys_ux_list'
                        id: '153b0fea3cfc4a89b2fea3634970f422'
                    }
                    'stm-list-all-requests-app': {
                        table: 'sys_ux_applicability_m2m_list'
                        id: 'b386e7e146c94dd2bc2dd0c8443b9b8b'
                    }
                    'stm-list-assigned-requests': {
                        table: 'sys_ux_list'
                        id: '7f28bcbd24c048feb2a900fec68bfb96'
                    }
                    'stm-list-assigned-requests-app': {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '2d9e41368d8845d5b76f3d68a5e5e7d2'
                    }
                    'stm-list-menu-config': {
                        table: 'sys_ux_list_menu_config'
                        id: '7f676e72fbd24077bb230562c40b0a18'
                    }
                    'stm-list-open-findings': {
                        table: 'sys_ux_list'
                        id: 'd8d79c85df414fa2bfa2f59a0d3874c3'
                    }
                    'stm-list-open-findings-app': {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '5f7cbd93669b409982791ed1c7d0da19'
                    }
                    'stm-list-open-requests': {
                        table: 'sys_ux_list'
                        id: 'ce3253820f494637a4c2cb9eea92e468'
                    }
                    'stm-list-open-requests-app': {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '69f397f78df74ce8bc3d85113a6097f4'
                    }
                    'stm-list-pending-docs': {
                        table: 'sys_ux_list'
                        id: 'a053185279b14cd0b0b1ce3e06a734c4'
                    }
                    'stm-list-pending-docs-app': {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '104f384be10142709a7e300fc743ccf7'
                    }
                    'stm-menu': {
                        table: 'sys_app_application'
                        id: '80783cfd01024f01aa95c3df362e9973'
                    }
                    'stm-w-approvals-bar': {
                        table: 'par_dashboard_widget'
                        id: '209efd2fa22946bdaed164ae55a855ad'
                    }
                    'stm-w-approved-list': {
                        table: 'par_dashboard_widget'
                        id: 'ba63441401054d5db0250bbe116ea67a'
                    }
                    'stm-w-assessment-status': {
                        table: 'par_dashboard_widget'
                        id: 'b4d9aa241cf545799a7edb16e8d16ebf'
                    }
                    'stm-w-category-donut': {
                        table: 'par_dashboard_widget'
                        id: '4a8384efa29b45a084bb9135ade7b892'
                    }
                    'stm-w-completed-count': {
                        table: 'par_dashboard_widget'
                        id: 'f6a399cd3599453b9a34cf2ed92ee3fd'
                    }
                    'stm-w-findings-trend': {
                        table: 'par_dashboard_widget'
                        id: '5fc890cc9b2448eabb6acdefa8ceed56'
                    }
                    'stm-w-in-progress': {
                        table: 'par_dashboard_widget'
                        id: '629cd7793bab4e068838da5cc6a3c9df'
                    }
                    'stm-w-open-findings': {
                        table: 'par_dashboard_widget'
                        id: '32f3e11f748f46419ac72bcc8ba08fbe'
                    }
                    'stm-w-overall-requests': {
                        table: 'par_dashboard_widget'
                        id: '6ec849ca60494b8c865abe7f4fb717ff'
                    }
                    'stm-w-pending-approval': {
                        table: 'par_dashboard_widget'
                        id: '88693776af5c4d1cad8251ca16e17aff'
                    }
                    'stm-w-pentest-requests': {
                        table: 'par_dashboard_widget'
                        id: 'fd2986e9c72745d098842f656070651b'
                    }
                    'stm-w-poc-requests': {
                        table: 'par_dashboard_widget'
                        id: '9d47a83cfde245db926ef1e5ff8aaa18'
                    }
                    'stm-w-remediation-bar': {
                        table: 'par_dashboard_widget'
                        id: '29ebbbc0460345439d6374d13b0799e4'
                    }
                    'stm-w-risks-donut': {
                        table: 'par_dashboard_widget'
                        id: 'f89ea0951d3c4af293e2da1e3b306555'
                    }
                    'stm-w-severity-bar': {
                        table: 'par_dashboard_widget'
                        id: '3f59e47950254344b6e99ea14408d124'
                    }
                    'stm-w-sla-trend': {
                        table: 'par_dashboard_widget'
                        id: 'ea4d7fd55f7e49fa957a20ce6bcf3755'
                    }
                    'stm-widget-findings-by-severity': {
                        table: 'par_dashboard_widget'
                        id: 'aedf84c1ee524d319f1c95e151909fb8'
                        deleted: true
                    }
                    'stm-widget-findings-remediation': {
                        table: 'par_dashboard_widget'
                        id: '484b764d11284e0a88039b24ed98553b'
                        deleted: true
                    }
                    'stm-widget-open-requests': {
                        table: 'par_dashboard_widget'
                        id: 'a4ac1b43d3cd450483149e3826f1120a'
                        deleted: true
                    }
                    'stm-widget-requests-by-category': {
                        table: 'par_dashboard_widget'
                        id: 'dbc215fd3f35498197ff63c586ec68b9'
                        deleted: true
                    }
                    'stm-widget-requests-by-state': {
                        table: 'par_dashboard_widget'
                        id: 'b6bb5f689d2b4c21bb78180b90b5abef'
                        deleted: true
                    }
                    'stm-workspace': {
                        table: 'sys_ux_page_registry'
                        id: '2e0a1fe1a5b54bd6aecc671557eec647'
                    }
                    'stm-workspace_sys_ux_app_config_workspace': {
                        table: 'sys_ux_app_config'
                        id: '78b53c65e24b48869d5447da11b56e0a'
                    }
                    'stm-workspace_sys_ux_app_route_home': {
                        table: 'sys_ux_app_route'
                        id: '21ea04fde94148d19aad94dcb1d8bb92'
                    }
                    'stm-workspace_sys_ux_app_route_list': {
                        table: 'sys_ux_app_route'
                        id: '62e159b74f8d47e49a84d3aab261f6f4'
                    }
                    'stm-workspace_sys_ux_app_route_record': {
                        table: 'sys_ux_app_route'
                        id: '659d3ef6ee9a4f1b94601125273c17b4'
                    }
                    'stm-workspace_sys_ux_app_route_simple-list': {
                        table: 'sys_ux_app_route'
                        id: 'e0108ea936ae44f099d6bd53c3901b85'
                    }
                    'stm-workspace_sys_ux_macroponent_record': {
                        table: 'sys_ux_macroponent'
                        id: 'c73826a068c1431289dfc5bc6612047b'
                    }
                    'stm-workspace_sys_ux_page_property_chrome_footer': {
                        table: 'sys_ux_page_property'
                        id: '4b0e4723912a46e1917b0999af6e6e47'
                    }
                    'stm-workspace_sys_ux_page_property_chrome_header': {
                        table: 'sys_ux_page_property'
                        id: '026f833dab544ca782f555ecfefd5259'
                    }
                    'stm-workspace_sys_ux_page_property_chrome_tab': {
                        table: 'sys_ux_page_property'
                        id: '16009314f9ed48618d3542f431ddc32c'
                    }
                    'stm-workspace_sys_ux_page_property_chrome_toolbar': {
                        table: 'sys_ux_page_property'
                        id: 'a436cc0c689544a2a8fb531011f5bfd3'
                    }
                    'stm-workspace_sys_ux_page_property_listConfigId': {
                        table: 'sys_ux_page_property'
                        id: '775e45827c9646c8a60c409314293769'
                    }
                    'stm-workspace_sys_ux_page_property_view': {
                        table: 'sys_ux_page_property'
                        id: '8fbe3aadbf3a4b80a413129e0943a327'
                    }
                    'stm-workspace_sys_ux_page_property_wbApplicabilityConfigId': {
                        table: 'sys_ux_page_property'
                        id: 'd0b334954a4f4778a3bf7db289c92adb'
                    }
                    'stm-workspace_sys_ux_registry_m2m_category_unifiedNav': {
                        table: 'sys_ux_registry_m2m_category'
                        id: '50bda697bd724b3ca24939c076c06ca6'
                    }
                    'stm-workspace_sys_ux_screen_home': {
                        table: 'sys_ux_screen'
                        id: 'd8ecd4c52cce4b818cf245aa712dd4e8'
                    }
                    'stm-workspace_sys_ux_screen_list': {
                        table: 'sys_ux_screen'
                        id: '55d63392cca2419a9111ff22097d27a4'
                    }
                    'stm-workspace_sys_ux_screen_record': {
                        table: 'sys_ux_screen'
                        id: '0d481330e2034c549f0e58c822199088'
                    }
                    'stm-workspace_sys_ux_screen_simple-list': {
                        table: 'sys_ux_screen'
                        id: 'f4b5a5e1978a42318d1bf80b0858f3b2'
                    }
                    'stm-workspace_sys_ux_screen_type_home': {
                        table: 'sys_ux_screen_type'
                        id: 'd93e8371bbd24748bca026e50aee807c'
                    }
                    'stm-workspace_sys_ux_screen_type_list': {
                        table: 'sys_ux_screen_type'
                        id: 'ecb3fd33535a4577b470a0f25872cc4d'
                    }
                    'stm-workspace_sys_ux_screen_type_record': {
                        table: 'sys_ux_screen_type'
                        id: '688ba194cba94e4f80703848bc2cf751'
                    }
                    'stm-workspace_sys_ux_screen_type_simple-list': {
                        table: 'sys_ux_screen_type'
                        id: 'fcaa32dd4d5846a0a4249e374084f9c8'
                    }
                    'stm-workspace-applicability': {
                        table: 'sys_ux_applicability'
                        id: '2a725223a61c40ea899e6243a0fbcba5'
                    }
                    'workspace.css': {
                        table: 'sys_ux_theme_asset'
                        id: 'bd2b7416c998446fb17e58f9bd54b8a9'
                    }
                }
                composite: [
                    {
                        table: 'sys_choice'
                        id: '0037b101d59e42de87e22d875a73bbca'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_severity'
                            value: 'informational'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '00e0e902be3642099d026370a6690388'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '012156ec9e6f4851bf132f206b776cc1'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_actual_start_date'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '01c7569bdf0845ae93a2866fb26119a0'
                        key: {
                            sys_security_acl: '59477ef57dda44cf93539c867cb6ed82'
                            sys_user_role: {
                                id: '132ef15c78b64506ac46d04bb525189b'
                                key: {
                                    name: 'x_snc_security_t_1.security_team'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0234e70476374afba1fd306c8134661d'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'state'
                            value: '7'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '0311177f5a504f9abf0929270b7ae956'
                        key: {
                            list_id: {
                                id: '6fd60ea1bf5e4f7eb49ea01ec0471388'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'u_environment'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '04a63d49ee9b4c93a325f69d2daca379'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_app_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '04b38d2801c44009afb0e9dd04a4e5bd'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_parent_request'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '052e9f0dc4d44ddfbb7b4291abb56412'
                        key: {
                            list_id: {
                                id: '284e9c7c22ca4fafb78415ceca633fdb'
                                key: {
                                    name: 'x_snc_security_t_1_document'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'u_parent_request'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '05fb1c95de0047a2821e36f7fad71eea'
                        key: {
                            sys_security_acl: 'd22b35719d6f479a9109fb273915a96f'
                            sys_user_role: {
                                id: '132ef15c78b64506ac46d04bb525189b'
                                key: {
                                    name: 'x_snc_security_t_1.security_team'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '07fabad239ad4fa1ab9ade7167bf7ccf'
                        key: {
                            sys_security_acl: '562a1e502db64da185597a87b5a304d7'
                            sys_user_role: {
                                id: '132ef15c78b64506ac46d04bb525189b'
                                key: {
                                    name: 'x_snc_security_t_1.security_team'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '09bdc14bf6e946a296d2f6bbb1ed9248'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_collection_phase'
                            value: 'phase_2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '105867d727d440bc92870a435df376a2'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_data_classification'
                            value: 'highly_confidential'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '10b1952feff74938a01323521f30857f'
                        key: {
                            list_id: {
                                id: '382b910043474ef387b6d55d621442d6'
                                key: {
                                    name: 'x_snc_security_t_1_document'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_snc_security_t_1_request'
                                }
                            }
                            element: 'u_status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1176efcdcad54fb08885bedf05cf3db0'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_compliance_driver'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '119a7fc8bd3d41c7bde46c5888505f6a'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'state'
                            value: '6'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '122f0d4a4f2040bd955426daaa1f7836'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_status'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '12ba524647654c5796c52a8c360ea305'
                        deleted: true
                        key: {
                            application_file: 'c38b501d8dc2440ea849a5c5fad33785'
                            source_artifact: 'e825c8353b274a84bf7e15a2555f4e9e'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '12c44acc52b243f5848394ab271577c8'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'state'
                            value: '2'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '132ef15c78b64506ac46d04bb525189b'
                        key: {
                            name: 'x_snc_security_t_1.security_team'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '134d55cb5cd04241a691c088a758111d'
                        key: {
                            list_id: {
                                id: '382b910043474ef387b6d55d621442d6'
                                key: {
                                    name: 'x_snc_security_t_1_document'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_snc_security_t_1_request'
                                }
                            }
                            element: 'u_document_type'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '13e4b3bca5cf411ba92ef59cf9e8927c'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_app_type'
                            value: 'infrastructure'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '144ae0967cc94f7fbd5f6ef0eeac267b'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_app_type'
                            value: 'web_application'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '18f3efc6d27049f39cae998cd36f5baf'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_document_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '1944662f7a954de1823ba3fbd06ee61d'
                        key: {
                            name: 'x_snc_security_t_1/vendor-lucide-react'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '19a03ecaea1540c6905bf28b84431c2e'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_compliance_driver'
                            value: 'pci_dss'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '19eca24f7c9049a49bc8611725e45ecb'
                        deleted: true
                        key: {
                            name: 'x_snc_security_t_1/portal-main'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1bb7db80abc94cf88803de488724fd11'
                        key: {
                            list_id: {
                                id: '382b910043474ef387b6d55d621442d6'
                                key: {
                                    name: 'x_snc_security_t_1_document'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_snc_security_t_1_request'
                                }
                            }
                            element: 'u_collection_phase'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1bd1e9633bbf4c9c9cc10b93efece389'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_finding_title'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '1da11c35cd5747aab542f5023d1a89ab'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1dae5f787f0c47c095fcb4e223a79f0b'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'state'
                            value: '100'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1e29c8b98e6549d5b9a6bdf476e0bd8a'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_severity'
                            value: 'medium'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1ea0bec735c04ed78b9a6eab2dafcd36'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'state'
                            value: '8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1ebd6e9399d6499a97f13308d4b5b80f'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_notes'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '1fb89b15c7634d54a412705563fee9f0'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '1fec2f7b73ce4a329de704f57501d9de'
                        key: {
                            name: 'x_snc_security_t_1_workspace.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '20755330950a4df285f0e566295878f5'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_actual_start_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '23378a27a2fd4340bba39e64e7161012'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_retest_result'
                            value: 'partial_pending'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '25ae82f6ceb944a2ad311abecbb08e6b'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_compliance_driver'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '26276cb105ce4b0ca722779e6fba9fde'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_data_classification'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '262f173183e24b958805580fd1d3d075'
                        key: {
                            list_id: {
                                id: '6fd60ea1bf5e4f7eb49ea01ec0471388'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2712605e4af64b6caaaf48932ff3e40f'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'state'
                            value: '10'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '27250fc787b545fc8583992a05f60563'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_actual_end_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2823c0e8603e4fed82c10b1b4df39917'
                        key: {
                            sys_security_acl: '05262142ba1c4b85a7d67d1da9ada767'
                            sys_user_role: {
                                id: 'f3243f5a5ce945719bf4dd13fd7963c2'
                                key: {
                                    name: 'x_snc_security_t_1.requestor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '284e9c7c22ca4fafb78415ceca633fdb'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '28e717b784ae43df8095d20d31b0e013'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_remediation_status'
                            value: 'retest_required'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '29140538a3b346d194c2b42d499295f4'
                        key: {
                            sys_security_acl: '833586d59e5748bd92f747967dea8bd2'
                            sys_user_role: {
                                id: 'f3243f5a5ce945719bf4dd13fd7963c2'
                                key: {
                                    name: 'x_snc_security_t_1.requestor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '294bd3f562f445a284afc7afb241cada'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_compliance_driver'
                            value: 'soc2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '29c9bd33b5374426bbd5bb52c682c58c'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_requestor'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2abae11e28384c3e9a3421fa443cd02d'
                        key: {
                            sys_security_acl: '05262142ba1c4b85a7d67d1da9ada767'
                            sys_user_role: {
                                id: '132ef15c78b64506ac46d04bb525189b'
                                key: {
                                    name: 'x_snc_security_t_1.security_team'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '31afb7410f60c350078879e300d1b236'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '31afb7410f60c350078879e300d1b23d'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_compliance_driver'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '31afb7410f60c350078879e300d1b274'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '3223f03d7eb741568bc9b358499403d7'
                        key: {
                            name: 'x_snc_security_t_1_request'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '33f73a5acc9f4914b33b7d5c2d35b615'
                        key: {
                            list_id: {
                                id: '382b910043474ef387b6d55d621442d6'
                                key: {
                                    name: 'x_snc_security_t_1_document'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_snc_security_t_1_request'
                                }
                            }
                            element: 'u_document_name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '35afb7410f60c350078879e300d1b23b'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_data_classification'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '35afb7410f60c350078879e300d1b279'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '22'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '366930bc572c4e9186630283f0f23f0d'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_testing_category'
                            value: 'cloud_security_review'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '36d507149b0f47c7b1965b2d19194786'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_document_type'
                            value: 'architecture_diagram'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '36ff9c219cbb4f66ba0352405770ca80'
                        key: {
                            name: 'x_snc_security_t_1/vendor-react-dom.js.map'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '370c938417944986b168bd428b0791ae'
                        key: {
                            name: 'x_snc_security_t_1_document'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '37d0835a847446a2a94d3bdf15e220fb'
                        key: {
                            list_id: {
                                id: '6fd60ea1bf5e4f7eb49ea01ec0471388'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_updated_on'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '37f7e43e02f143c5aab2f329cc96836e'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'x_snc_security_t_1_request'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3803d05cf89c450aa207259369aea73c'
                        key: {
                            sys_security_acl: '562a1e502db64da185597a87b5a304d7'
                            sys_user_role: {
                                id: 'f3243f5a5ce945719bf4dd13fd7963c2'
                                key: {
                                    name: 'x_snc_security_t_1.requestor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '382b910043474ef387b6d55d621442d6'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'x_snc_security_t_1_request'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '388b68f6cc8f4cb0b6f70b994ba086e5'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_severity'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '394fb2f7152647aeac3c1b22fb6b71ac'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_requestor'
                            language: 'en'
                        }
                    },
                    {
                        table: 'par_dashboard_visibility'
                        id: '39629893d1904c94b505b9384fb62456'
                        key: {
                            dashboard: 'c300a7f3a9f54674b366dfe5cb0fa01a'
                            experience: '2e0a1fe1a5b54bd6aecc671557eec647'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '39a345fc95ce48bcbe1338a4b20c5087'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_collection_phase'
                            value: 'phase_1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '39afb7410f60c350078879e300d1b239'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '39afb7410f60c350078879e300d1b240'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_environment_detail'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '39afb7410f60c350078879e300d1b277'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_vendor'
                            position: '20'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '3a08d783e24e4d079d9e13eeb8eec3a1'
                        key: {
                            list_id: {
                                id: '4107d73eff49459389d686605d855e68'
                                key: {
                                    name: 'x_snc_security_t_1_finding'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'u_finding_title'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3b20595791074ad9976a010f7a7f83d7'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_testing_category'
                            value: 'penetration_test'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '3c8fe2bf372749cd819a547d59f57ea3'
                        key: {
                            list_id: {
                                id: '4107d73eff49459389d686605d855e68'
                                key: {
                                    name: 'x_snc_security_t_1_finding'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'u_parent_request'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3cd103098ba94458adc4537f9ddbe428'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_parent_request'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3dafb7410f60c350078879e300d1b237'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3dafb7410f60c350078879e300d1b23e'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_department'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3dafb7410f60c350078879e300d1b275'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_requested_start_date'
                            position: '18'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3e44e66fffda4a0cae14164438d05b08'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_department'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3f7a1f8056c44202b7f6aa56712d4830'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_compliance_driver'
                            value: 'internal_policy'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3fde3d0a3b5349cfaee31a19e07b57cc'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_due_date'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '4107d73eff49459389d686605d855e68'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '415f511d90174b4b961a6bc7d72697ec'
                        key: {
                            sys_security_acl: '7c7bf9c495ca4072aa2c5312e783f36c'
                            sys_user_role: {
                                id: 'f3243f5a5ce945719bf4dd13fd7963c2'
                                key: {
                                    name: 'x_snc_security_t_1.requestor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4231f0a1419d4a95a320da7a8990aec6'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_environment'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '42334f89058143ed926161b927894ad0'
                        key: {
                            list_id: {
                                id: '6fd60ea1bf5e4f7eb49ea01ec0471388'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'u_project_name'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '427375b9f2a641a9852cbce31fbde789'
                        key: {
                            list_id: {
                                id: '37f7e43e02f143c5aab2f329cc96836e'
                                key: {
                                    name: 'x_snc_security_t_1_finding'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_snc_security_t_1_request'
                                }
                            }
                            element: 'u_severity'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '44d7084a502f447998311f0085264716'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_retest_result'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4591f938d5844fa693f5deb4949f3faa'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_environment'
                            value: 'production'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4657bd8a40134d9e99f27c57c5dd6d53'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_remediation_status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '46cb4796a09541518042b68dc6bce962'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_severity'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '46cdf3405f664f69badf41e0183e7b8f'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_project_name'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '471bb57676bd4f958897c7d443e93da9'
                        deleted: true
                        key: {
                            application_file: '9b26ed79586c4724a72f5148cbac9e8c'
                            source_artifact: 'e825c8353b274a84bf7e15a2555f4e9e'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '47f64bc3606445968de01f99c9a240f9'
                        key: {
                            role: {
                                id: 'dab6e9779580419ab544dcfb17b7c0d5'
                                key: {
                                    name: 'x_snc_security_t_1.security_lead'
                                }
                            }
                            contains: {
                                id: '132ef15c78b64506ac46d04bb525189b'
                                key: {
                                    name: 'x_snc_security_t_1.security_team'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4856ec1ec9b8468d9addf58653bd5478'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_remediation_status'
                            value: 'closed'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4ac0f54d62f749259264853121638528'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4af328843aeb4af3bb39d2369a871df3'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_app_type'
                            value: 'internal_system'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4d4c29aa249d44ab9a85496a148e2dab'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_severity'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4dcd6bd7a5f94b1c99377fea5fccf172'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_document_type'
                            value: 'nda'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '4dd16529699c45faa9e78c7b9043d8f3'
                        key: {
                            list_id: {
                                id: '6fd60ea1bf5e4f7eb49ea01ec0471388'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '4ddadf6ff94e45a3a72b13dec6aaa140'
                        key: {
                            list_id: {
                                id: '6fd60ea1bf5e4f7eb49ea01ec0471388'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'u_testing_category'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4de7adcbcc774f8c8216a47512637391'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_severity'
                            value: 'critical'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4e767791d6194a638f554cacdb5db2bc'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '51b5ef4464f64a438a2d024c4c7a1ef9'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_remediation_notes'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '52b8d078c9304459b3051d60b95e0fd4'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_data_classification'
                            value: 'internal'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '534be0165ce541c089afd3ad19cd9389'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_document_type'
                            value: 'scope_statement'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '53f50b2e7aa349439632c7826476602d'
                        key: {
                            application_file: '57cd57b4b8f74d4ebdeb93018273cc37'
                            source_artifact: 'e825c8353b274a84bf7e15a2555f4e9e'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '551b335b354f4db3884c5796560f607d'
                        deleted: true
                        key: {
                            name: 'x_snc_security_t_1/portal-main.js.map'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '572c16b9e294401aaf0a400ceee80593'
                        key: {
                            application_file: 'df6397e97bb34f50a127e304e61e173a'
                            source_artifact: 'e825c8353b274a84bf7e15a2555f4e9e'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '579b43d51e194281a4269a9a43ca898e'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_actual_end_date'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '57cd57b4b8f74d4ebdeb93018273cc37'
                        key: {
                            endpoint: 'x_snc_security_t_1_portal.do'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5becf1910a6b4d4b8e7ed4e355ed7d73'
                        key: {
                            sys_security_acl: '367a9628ef084d469a3d041f4c99ee7c'
                            sys_user_role: {
                                id: 'dab6e9779580419ab544dcfb17b7c0d5'
                                key: {
                                    name: 'x_snc_security_t_1.security_lead'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '60e90444521b4b99aaa65058f8052be1'
                        key: {
                            list_id: {
                                id: '6fd60ea1bf5e4f7eb49ea01ec0471388'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6418986307ef4b6688a3b6709c73aeca'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_retest_result'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '64d6d58f931647d6a63ba5d7999906a7'
                        key: {
                            sys_security_acl: 'dd6d50d3e5784bd082b2d395c239ed11'
                            sys_user_role: {
                                id: '132ef15c78b64506ac46d04bb525189b'
                                key: {
                                    name: 'x_snc_security_t_1.security_team'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '65ba925dea454df487b4953b080c97cd'
                        key: {
                            name: 'x_snc_security_t_1_request'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '664bc8cd832d4bbc82afc3d3e662f664'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_retest_result'
                            value: 'pass'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6692bdcf661e4fb0baf52e25dd7e2326'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_document_type'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '6a2f8519e5f340f8a3938efdadb73e81'
                        key: {
                            name: 'x_snc_security_t_1_document'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6be7a34481c347e0a0f707eb060a6f61'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_data_classification'
                            value: 'public'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6bfc5046da1c4a969057d42cb41e939a'
                        key: {
                            list_id: {
                                id: '6fd60ea1bf5e4f7eb49ea01ec0471388'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'u_data_classification'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6c0a26c093e84244a23fafca413885de'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_document_type'
                            value: 'previous_test_report'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6cb7f11d50ce44169ef5a4983d5a85f4'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_finding_description'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6e8850e946144b589090582593c3f942'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_recommendation'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6f4d8dfef84e4889ade7eee5f3dccfc4'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_severity'
                            value: 'high'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '6fd60ea1bf5e4f7eb49ea01ec0471388'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '71f8b50e8e694c5a9ba38b09574899a7'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_testing_category'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '730cf6aab0c94d728458f2547036fb43'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'state'
                            value: '4'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '73ab7b1f872e4ae193898deac4a6697a'
                        deleted: true
                        key: {
                            name: 'x_snc_security_t_1/main'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '741153e6c74c4267b6e7e5f5c23699f6'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_finding_description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '74b5aab85bd743ef85ca1ac39d987d1a'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_vendor'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7584fca13c724c2087c02cf6697a71fe'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_project_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '77eb03ac683240cb82ed77673110cc9d'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_testing_category'
                            value: 'third_party_assessment'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7848b5496a874e7ebfffdd15af2e8833'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_environment'
                            value: 'development'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '787b8aacc17c425d90bf2893ab4600ea'
                        key: {
                            category: 'x_snc_security_t_1_request'
                            prefix: 'SECTEST'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '78941f824d8847c1a9e19f218ec9f080'
                        key: {
                            list_id: {
                                id: '37f7e43e02f143c5aab2f329cc96836e'
                                key: {
                                    name: 'x_snc_security_t_1_finding'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_snc_security_t_1_request'
                                }
                            }
                            element: 'u_retest_result'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7994b710780b46ba9bd8058cfeb065e6'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7af35993dbcb4ed6a6703708722ef2a1'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_business_justification'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '7b8701500e5646bc8cff6382e53abed7'
                        key: {
                            endpoint: 'x_snc_security_t_1_workspace.do'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '7ccf2e6d13e242a79b0beef36bfbe3bc'
                        key: {
                            list_id: {
                                id: '37f7e43e02f143c5aab2f329cc96836e'
                                key: {
                                    name: 'x_snc_security_t_1_finding'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_snc_security_t_1_request'
                                }
                            }
                            element: 'u_due_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7e5231cd64bf4fcda5dfec8f70ee0c7a'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_environment_detail'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7fcd77a7a99041be841f41e011fdad25'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_environment'
                            value: 'uat'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '7ff0a89f182f4de28d6a5aade1d557fb'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_document_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '804262c4707d4a86a86a7cc104207558'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_app_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '80a2d5de6f96420ca1d422c2b84ceced'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_remediation_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '82f7174d4cc64f158b1bda05b9908bda'
                        key: {
                            sys_security_acl: 'd22b35719d6f479a9109fb273915a96f'
                            sys_user_role: {
                                id: 'f3243f5a5ce945719bf4dd13fd7963c2'
                                key: {
                                    name: 'x_snc_security_t_1.requestor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary_override'
                        id: '834fedac98c84ac2950d445f55c7254c'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '83a1be11285041ce9332c7c2c2afc13e'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_compliance_driver'
                            value: 'iso_27001'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '882928ca09ff40c495a64cb69ae380cb'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'state'
                            value: '3'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '89b87f0620624b5097eda44f49f0b03d'
                        key: {
                            list_id: {
                                id: '284e9c7c22ca4fafb78415ceca633fdb'
                                key: {
                                    name: 'x_snc_security_t_1_document'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'u_notes'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '89d68371f36140c8b3c7605083d62ea1'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_testing_category'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8ac021bd4f6a4fd89178e1733e2703f1'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_compliance_driver'
                            value: 'project_gate'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8b518052c1fe42ab84434fcca62f8561'
                        key: {
                            sys_security_acl: 'b14b4921a1dc4507b058cd43dc78b232'
                            sys_user_role: {
                                id: 'dab6e9779580419ab544dcfb17b7c0d5'
                                key: {
                                    name: 'x_snc_security_t_1.security_lead'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '8b5a9afe5fe149348bd7fd397c159d3e'
                        key: {
                            list_id: {
                                id: '4107d73eff49459389d686605d855e68'
                                key: {
                                    name: 'x_snc_security_t_1_finding'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'u_retest_result'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '8c534960a1a24a62b8cbc1afbc89ca90'
                        key: {
                            list_id: {
                                id: '6fd60ea1bf5e4f7eb49ea01ec0471388'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'u_requestor'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8cf43bd1619544708491b1b24a46f1d3'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_collection_phase'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8f7a235a64dd4bb080943db04858c8d9'
                        key: {
                            sys_security_acl: '833586d59e5748bd92f747967dea8bd2'
                            sys_user_role: {
                                id: '132ef15c78b64506ac46d04bb525189b'
                                key: {
                                    name: 'x_snc_security_t_1.security_team'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '90c9fa62cf0b4e0483fa555b938e7aee'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_testing_category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '910c03026fc549e8a8e28eade36e3ea2'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_status'
                            value: 'not_required'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '914b3c1e1b8b4ff1923ff12ea6059044'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_data_classification'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '924a1c60e4524e0f8c8abfd499fcea1e'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '92a7be7aaa5a4522a824c30d9c1e4471'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_department'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9418ee3acd754bd4aa589cf387d8714e'
                        key: {
                            list_id: {
                                id: '4107d73eff49459389d686605d855e68'
                                key: {
                                    name: 'x_snc_security_t_1_finding'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'u_due_date'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '95ffd3a0f57c4c7ca8dd1a2496094ea0'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_environment'
                            value: 'cloud'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '96563cf0e64a4789a6a18c124e1ed50d'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_collection_phase'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '973cbb09b366411e93db9f6a1c0f4bc1'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_retest_result'
                            value: 'fail'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '97fe1f8b36fb4f21b6fe774e7db34767'
                        key: {
                            dashboard: 'c300a7f3a9f54674b366dfe5cb0fa01a'
                            dashboard_tab: '52d43e81dde44a88b1e45579232fb931'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '98cc9c416bec480ebc3c2b893c35c11d'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_requested_start_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '99592ad415d74c378386ad6ec5f2668e'
                        key: {
                            list_id: {
                                id: '284e9c7c22ca4fafb78415ceca633fdb'
                                key: {
                                    name: 'x_snc_security_t_1_document'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'u_document_type'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '9a6253a9ab2d414ba7ea21d1debb3313'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_remediation_status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9b1952f37fe54527b63fde3e90645910'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_data_classification'
                            value: 'confidential'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9b24dbb27d71462983d30bff0e87871e'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_remediation_status'
                            value: 'remediated'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '9b26ed79586c4724a72f5148cbac9e8c'
                        deleted: true
                        key: {
                            name: 'x_snc_security_t_1/stm-portal-entry'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9c49c8ccbf674f518853c4afaf18f3ce'
                        key: {
                            sys_security_acl: '879449111c09476394b223b8bfd4ceb9'
                            sys_user_role: {
                                id: '132ef15c78b64506ac46d04bb525189b'
                                key: {
                                    name: 'x_snc_security_t_1.security_team'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9e032c972c9e4e75bf43885d23977ba7'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_affected_component'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a0b92f6170824bc4b152c614571ceb00'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_due_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a215e264ae9b45ea9e8a0e8676bd66d6'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a21cee27d64e4378abb1d53e3b840baa'
                        key: {
                            list_id: {
                                id: '382b910043474ef387b6d55d621442d6'
                                key: {
                                    name: 'x_snc_security_t_1_document'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_snc_security_t_1_request'
                                }
                            }
                            element: 'u_notes'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a2ba8a3f6f394638856bd836f5836954'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_compliance_driver'
                            value: 'gdpr'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a2bb732f583e427d8dbed6ad5b307454'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'state'
                            value: '200'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a4dddeae58054eb9ac2d6c8159f12e60'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_app_type'
                            value: 'mobile_app'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a5c5a19900e94da9bc44102f3a07dcaa'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_document_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a61b3ad5e6d34e8c9b3a1ad7fb487b59'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_collection_phase'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'a889ea4d4dca4575b1b47177da699ce6'
                        deleted: true
                        key: {
                            application_file: '551b335b354f4db3884c5796560f607d'
                            source_artifact: 'e825c8353b274a84bf7e15a2555f4e9e'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a8a23caeec3942e7adac0ef88d37c29d'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_requested_start_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a9a0630e6c544cedb7e895d9866a8b8a'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_vendor'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a9e72a0757554e13bbaf77a4aedc9823'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'acf6a6acd6f5413fa90e3a97d9b0fccc'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_document_type'
                            value: 'rules_of_engagement'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'adf98c1d4e134136a70ffe4691e8e5f9'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_remediation_status'
                            value: 'open'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b065102be23a4cdaa01d37bd7dd38096'
                        key: {
                            list_id: {
                                id: '284e9c7c22ca4fafb78415ceca633fdb'
                                key: {
                                    name: 'x_snc_security_t_1_document'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'u_document_name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b12febba373a4670b1dffbcf150e6ae1'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_data_classification'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b1afb7410f60c350078879e300d1b235'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_actual_end_date'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b1afb7410f60c350078879e300d1b23c'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b1afb7410f60c350078879e300d1b273'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_project_name'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b1afb7410f60c350078879e300d1b27a'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_vendor_ref'
                            position: '23'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b2c5ba3f465642afa2fde38add48e4cf'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_severity'
                            value: 'low'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b3670b9a1f3f4a588b73133dd9e976da'
                        key: {
                            sys_security_acl: '35831322d99143e4876764506b733e7f'
                            sys_user_role: {
                                id: '132ef15c78b64506ac46d04bb525189b'
                                key: {
                                    name: 'x_snc_security_t_1.security_team'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b430db094fd54090b3b0ceff88e6488a'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_remediation_owner'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b45ba884f770440d97410b0c91cf5673'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_document_type'
                            value: 'data_flow_diagram'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b48f3518a29d4b7681011eeb12bcef2c'
                        key: {
                            list_id: {
                                id: '6fd60ea1bf5e4f7eb49ea01ec0471388'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'u_vendor'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b4fb423820bb4bedb73c9a588e9dfd24'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_compliance_driver'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b570b99289964a9cb6c5ca1014a519f9'
                        key: {
                            list_id: {
                                id: '37f7e43e02f143c5aab2f329cc96836e'
                                key: {
                                    name: 'x_snc_security_t_1_finding'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_snc_security_t_1_request'
                                }
                            }
                            element: 'u_remediation_status'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b5afb7410f60c350078879e300d1b21a'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b5afb7410f60c350078879e300d1b23a'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_app_type'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b5afb7410f60c350078879e300d1b278'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_testing_category'
                            position: '21'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b5d36715c2334d0486ba5456274858a1'
                        key: {
                            sys_security_acl: '7c7bf9c495ca4072aa2c5312e783f36c'
                            sys_user_role: {
                                id: '132ef15c78b64506ac46d04bb525189b'
                                key: {
                                    name: 'x_snc_security_t_1.security_team'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b6453803de56426a88edb8d5c5a5db39'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_document_type'
                            value: 'network_diagram'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b897440e9cbe4853b1a47591d3f820ad'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_document_name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b9afb7410f60c350078879e300d1b238'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_business_justification'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b9afb7410f60c350078879e300d1b23f'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_environment'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b9afb7410f60c350078879e300d1b276'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '19'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'bac2d5f3330f4e1f8a9a5893d0974609'
                        key: {
                            list_id: {
                                id: '4107d73eff49459389d686605d855e68'
                                key: {
                                    name: 'x_snc_security_t_1_finding'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'u_severity'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bb7b44ab402a4eb6a543c5f4619ee972'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_environment_detail'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bdafb7410f60c350078879e300d1b236'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_actual_start_date'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bdafb7410f60c350078879e300d1b23d'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bdafb7410f60c350078879e300d1b274'
                        key: {
                            sys_ui_section: {
                                id: 'f1afb7410f60c350078879e300d1b213'
                                key: {
                                    name: 'x_snc_security_t_1_request'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'u_requestor'
                            position: '17'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c0036415f3c24ef79a21f47731fffca0'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_retest_result'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c244c93241024ae486d5eb33830fdcdd'
                        key: {
                            list_id: {
                                id: '4107d73eff49459389d686605d855e68'
                                key: {
                                    name: 'x_snc_security_t_1_finding'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'u_remediation_status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c342791d36a948fc8dd90fb0685b96bb'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_environment'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'c38b501d8dc2440ea849a5c5fad33785'
                        deleted: true
                        key: {
                            name: 'x_snc_security_t_1/stm-portal-entry.js.map'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c7659ec25f104064b3332d709034f5ce'
                        key: {
                            list_id: {
                                id: '37f7e43e02f143c5aab2f329cc96836e'
                                key: {
                                    name: 'x_snc_security_t_1_finding'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_snc_security_t_1_request'
                                }
                            }
                            element: 'u_remediation_owner'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c78cc7cf070c4bf8ab8a1d665ba15d82'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_remediation_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'ca18a6398d4d4721911c7ca91bb8c442'
                        key: {
                            name: 'x_snc_security_t_1/vendor-lucide-react.js.map'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd11ac1d972d545c0a44b787d9bddf2bd'
                        key: {
                            list_id: {
                                id: '37f7e43e02f143c5aab2f329cc96836e'
                                key: {
                                    name: 'x_snc_security_t_1_finding'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_snc_security_t_1_request'
                                }
                            }
                            element: 'u_finding_title'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd24ed5bbff0a4f468f6b241cfdd7c999'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_remediation_status'
                            value: 'in_progress'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd2a38629abe9474bad83ee25b81cc975'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_document_type'
                            value: 'other'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd37c7b29b8734f169d93978c77477a83'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_status'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'd3f0770995944493b990d8b54d14922c'
                        key: {
                            role: {
                                id: '132ef15c78b64506ac46d04bb525189b'
                                key: {
                                    name: 'x_snc_security_t_1.security_team'
                                }
                            }
                            contains: {
                                id: 'ec8d2da55aff407d9957cb1727b42e1b'
                                key: {
                                    name: 'canvas_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd578dfa7b029446a841f67b819db2832'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_remediation_status'
                            value: 'accepted_risk'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd665282c340642ba845ffcf8bdd318ce'
                        key: {
                            list_id: {
                                id: '284e9c7c22ca4fafb78415ceca633fdb'
                                key: {
                                    name: 'x_snc_security_t_1_document'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'u_status'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'd69448259bdd4a0791c562acec225024'
                        key: {
                            name: 'x_snc_security_t_1/vendor-react-dom'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd9b48fc087bd4a02be66f559b2f6e9c9'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'state'
                            value: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'da00b2b308cc49249c4287fbaf25cf6b'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_business_justification'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'dab6e9779580419ab544dcfb17b7c0d5'
                        key: {
                            name: 'x_snc_security_t_1.security_lead'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dae14b9c4f2d401383e63c293e3623a4'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_vendor_ref'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'dc0208fb5b264b28ba7254044e4d2def'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'state'
                            value: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dc4eed488498411bbc74bbd557e5d7f2'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_finding_title'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'dd5d6b966272435dabf0e28df63bb603'
                        deleted: true
                        key: {
                            application_file: 'e118b527901f4ed3aa2ee1d7f1773755'
                            source_artifact: 'e825c8353b274a84bf7e15a2555f4e9e'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dd85f77473c14d64ab0a48b87637dd6a'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_recommendation'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'df6079f4542e4aa0a33784fcb4c9a00f'
                        deleted: true
                        key: {
                            application_file: '19eca24f7c9049a49bc8611725e45ecb'
                            source_artifact: 'e825c8353b274a84bf7e15a2555f4e9e'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'df6397e97bb34f50a127e304e61e173a'
                        key: {
                            name: 'x_snc_security_t_1/workspace-main.js.map'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'e118b527901f4ed3aa2ee1d7f1773755'
                        deleted: true
                        key: {
                            name: 'x_snc_security_t_1/main.js.map'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e216b6b6157946a38a02dd8f098c38b9'
                        key: {
                            list_id: {
                                id: '284e9c7c22ca4fafb78415ceca633fdb'
                                key: {
                                    name: 'x_snc_security_t_1_document'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'u_collection_phase'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'e2f980a5caaa446182b1a7ab997aa2ff'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_environment'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e42ae9f3b0ae45cca1dca522f6421e6d'
                        key: {
                            list_id: {
                                id: '4107d73eff49459389d686605d855e68'
                                key: {
                                    name: 'x_snc_security_t_1_finding'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'u_affected_component'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e8254b870a024aaeaf291b82293d1140'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_testing_category'
                            value: 'vulnerability_assessment'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: 'e825c8353b274a84bf7e15a2555f4e9e'
                        key: {
                            name: 'x_snc_security_t_1_portal.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'e83436e273da40d7af215ba2164fe35f'
                        key: {
                            application_file: 'f0e91e85dc574fae863a12db2cb3fe4d'
                            source_artifact: '1fec2f7b73ce4a329de704f57501d9de'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e9100f65bdec4a6195bbe4e77c2099c8'
                        key: {
                            sys_security_acl: '59477ef57dda44cf93539c867cb6ed82'
                            sys_user_role: {
                                id: 'f3243f5a5ce945719bf4dd13fd7963c2'
                                key: {
                                    name: 'x_snc_security_t_1.requestor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'eb12f4110f564e7089162f4623cfaf7a'
                        key: {
                            list_id: {
                                id: '37f7e43e02f143c5aab2f329cc96836e'
                                key: {
                                    name: 'x_snc_security_t_1_finding'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'x_snc_security_t_1_request'
                                }
                            }
                            element: 'u_affected_component'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ed32d019a21744b7a31deb998847c168'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_status'
                            value: 'received'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ed57dc7c3ddf49dca8d37fe5e6277a44'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_parent_request'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'f0e91e85dc574fae863a12db2cb3fe4d'
                        key: {
                            name: 'x_snc_security_t_1/workspace-main'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'f1afb7410f60c350078879e300d1b213'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'f2a6049b58284074be91b7fe0b674372'
                        key: {
                            application_file: '7b8701500e5646bc8cff6382e53abed7'
                            source_artifact: '1fec2f7b73ce4a329de704f57501d9de'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'f3243f5a5ce945719bf4dd13fd7963c2'
                        key: {
                            name: 'x_snc_security_t_1.requestor'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f3b51542104e4a77b805754ca4a9bc02'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_affected_component'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'f492585936ed40a59724d53c93c483c4'
                        key: {
                            list_id: {
                                id: '4107d73eff49459389d686605d855e68'
                                key: {
                                    name: 'x_snc_security_t_1_finding'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'u_remediation_owner'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f4faad37298b4e46aa0d669197657c40'
                        key: {
                            sys_security_acl: '833e2906878e4e6e8280025a2d1f230e'
                            sys_user_role: {
                                id: '132ef15c78b64506ac46d04bb525189b'
                                key: {
                                    name: 'x_snc_security_t_1.security_team'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f52483a6faee41f28d41483821ce7757'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_testing_category'
                            value: 'code_review'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f5693ec57ef54d18a8235ffb47e8bbba'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'u_status'
                            value: 'pending'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f5d29691d3384421ac44c7df0c8195c7'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'state'
                            value: '9'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'f7179e9200af4a2985efe4a63fea6cb3'
                        deleted: true
                        key: {
                            application_file: '73ab7b1f872e4ae193898deac4a6697a'
                            source_artifact: 'e825c8353b274a84bf7e15a2555f4e9e'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f72f86bcaae6481e81c8e6bb9bb33632'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_app_type'
                            value: 'api'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f78b4542987b408ca26c525710185148'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_vendor_ref'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fae7271f48b5493a900504c80169e34d'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_remediation_owner'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'fb24ac40a9804155a4ee03c9d92fc467'
                        key: {
                            application_file: 'f0e91e85dc574fae863a12db2cb3fe4d'
                            source_artifact: 'e825c8353b274a84bf7e15a2555f4e9e'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fb8cfe4e4d7c45e6b7aa57c3c6790544'
                        key: {
                            sys_security_acl: '833e2906878e4e6e8280025a2d1f230e'
                            sys_user_role: {
                                id: 'dab6e9779580419ab544dcfb17b7c0d5'
                                key: {
                                    name: 'x_snc_security_t_1.security_lead'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fca0a2dc527b44d08c583a850c3544be'
                        key: {
                            name: 'x_snc_security_t_1_document'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fe2a021d818b48c58cfb603a613ab802'
                        key: {
                            name: 'x_snc_security_t_1_finding'
                            element: 'u_parent_request'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'fee4f10a3faa4dd3ba22cd78d19ab915'
                        key: {
                            name: 'x_snc_security_t_1_request'
                            element: 'u_app_type'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'ff488f2e3e334354a78b80772ea0c42f'
                        key: {
                            application_file: 'df6397e97bb34f50a127e304e61e173a'
                            source_artifact: '1fec2f7b73ce4a329de704f57501d9de'
                        }
                    },
                ]
            }
        }
    }
}
