import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Create FHIR Datastore",
					"value": "Create FHIR Datastore",
					"action": "Create FHIR Datastore",
					"description": "Creates a Data Store that can ingest and export FHIR formatted data.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=HealthLake.CreateFHIRDatastore"
						}
					}
				},
				{
					"name": "Delete FHIR Datastore",
					"value": "Delete FHIR Datastore",
					"action": "Delete FHIR Datastore",
					"description": "Deletes a Data Store. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=HealthLake.DeleteFHIRDatastore"
						}
					}
				},
				{
					"name": "Describe FHIR Datastore",
					"value": "Describe FHIR Datastore",
					"action": "Describe FHIR Datastore",
					"description": "Gets the properties associated with the FHIR Data Store, including the Data Store ID, Data Store ARN, Data Store name, Data Store status, created at, Data Store type version, and Data Store endpoint.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=HealthLake.DescribeFHIRDatastore"
						}
					}
				},
				{
					"name": "Describe FHIR Export Job",
					"value": "Describe FHIR Export Job",
					"action": "Describe FHIR Export Job",
					"description": "Displays the properties of a FHIR export job, including the ID, ARN, name, and the status of the job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=HealthLake.DescribeFHIRExportJob"
						}
					}
				},
				{
					"name": "Describe FHIR Import Job",
					"value": "Describe FHIR Import Job",
					"action": "Describe FHIR Import Job",
					"description": "Displays the properties of a FHIR import job, including the ID, ARN, name, and the status of the job. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=HealthLake.DescribeFHIRImportJob"
						}
					}
				},
				{
					"name": "List FHIR Datastores",
					"value": "List FHIR Datastores",
					"action": "List FHIR Datastores",
					"description": "Lists all FHIR Data Stores that are in the user’s account, regardless of Data Store status.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=HealthLake.ListFHIRDatastores"
						}
					}
				},
				{
					"name": "List FHIR Export Jobs",
					"value": "List FHIR Export Jobs",
					"action": "List FHIR Export Jobs",
					"description": " Lists all FHIR export jobs associated with an account and their statuses. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=HealthLake.ListFHIRExportJobs"
						}
					}
				},
				{
					"name": "List FHIR Import Jobs",
					"value": "List FHIR Import Jobs",
					"action": "List FHIR Import Jobs",
					"description": " Lists all FHIR import jobs associated with an account and their statuses. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=HealthLake.ListFHIRImportJobs"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": " Returns a list of all existing tags associated with a Data Store. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=HealthLake.ListTagsForResource"
						}
					}
				},
				{
					"name": "Start FHIR Export Job",
					"value": "Start FHIR Export Job",
					"action": "Start FHIR Export Job",
					"description": "Begins a FHIR export job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=HealthLake.StartFHIRExportJob"
						}
					}
				},
				{
					"name": "Start FHIR Import Job",
					"value": "Start FHIR Import Job",
					"action": "Start FHIR Import Job",
					"description": "Begins a FHIR Import job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=HealthLake.StartFHIRImportJob"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": " Adds a user specifed key and value tag to a Data Store. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=HealthLake.TagResource"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": " Removes tags from a Data Store. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=HealthLake.UntagResource"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=HealthLake.CreateFHIRDatastore",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create FHIR Datastore"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "HealthLake.CreateFHIRDatastore",
			"type": "options",
			"options": [
				{
					"name": "Health Lake Create FHIR Datastore",
					"value": "HealthLake.CreateFHIRDatastore"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create FHIR Datastore"
					]
				}
			}
		},
		{
			"displayName": "Datastore Name",
			"name": "DatastoreName",
			"type": "string",
			"default": "",
			"description": "The user generated name for the Data Store.",
			"routing": {
				"send": {
					"property": "DatastoreName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create FHIR Datastore"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Datastore Type Version",
			"name": "DatastoreTypeVersion",
			"type": "options",
			"default": "R4",
			"description": "The FHIR version of the Data Store. The only supported version is R4.",
			"options": [
				{
					"name": "R 4",
					"value": "R4"
				}
			],
			"routing": {
				"send": {
					"property": "DatastoreTypeVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create FHIR Datastore"
					]
				}
			}
		},
		{
			"displayName": "Sse Configuration",
			"name": "SseConfiguration",
			"type": "json",
			"default": "{\n  \"KmsEncryptionConfig\": {\n    \"CmkType\": {},\n    \"KmsKeyId\": {}\n  }\n}",
			"description": " The server-side encryption key configuration for a customer provided encryption key specified for creating a Data Store. ",
			"routing": {
				"send": {
					"property": "SseConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create FHIR Datastore"
					]
				}
			}
		},
		{
			"displayName": "Preload Data Config",
			"name": "PreloadDataConfig",
			"type": "json",
			"default": "{}",
			"description": "Optional parameter to preload data upon creation of the Data Store. Currently, the only supported preloaded data is synthetic data generated from Synthea.",
			"routing": {
				"send": {
					"property": "PreloadDataConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create FHIR Datastore"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "Optional user provided token used for ensuring idempotency.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create FHIR Datastore"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": " Resource tags that are applied to a Data Store when it is created. ",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create FHIR Datastore"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create FHIR Datastore"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=HealthLake.DeleteFHIRDatastore",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete FHIR Datastore"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "HealthLake.DeleteFHIRDatastore",
			"type": "options",
			"options": [
				{
					"name": "Health Lake Delete FHIR Datastore",
					"value": "HealthLake.DeleteFHIRDatastore"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete FHIR Datastore"
					]
				}
			}
		},
		{
			"displayName": "Datastore ID",
			"name": "DatastoreId",
			"type": "string",
			"default": "",
			"description": " The AWS-generated ID for the Data Store to be deleted.",
			"routing": {
				"send": {
					"property": "DatastoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete FHIR Datastore"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete FHIR Datastore"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=HealthLake.DescribeFHIRDatastore",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe FHIR Datastore"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "HealthLake.DescribeFHIRDatastore",
			"type": "options",
			"options": [
				{
					"name": "Health Lake Describe FHIR Datastore",
					"value": "HealthLake.DescribeFHIRDatastore"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe FHIR Datastore"
					]
				}
			}
		},
		{
			"displayName": "Datastore ID",
			"name": "DatastoreId",
			"type": "string",
			"default": "",
			"description": "The AWS-generated Data Store id. This is part of the ‘CreateFHIRDatastore’ output.",
			"routing": {
				"send": {
					"property": "DatastoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe FHIR Datastore"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe FHIR Datastore"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=HealthLake.DescribeFHIRExportJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe FHIR Export Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "HealthLake.DescribeFHIRExportJob",
			"type": "options",
			"options": [
				{
					"name": "Health Lake Describe FHIR Export Job",
					"value": "HealthLake.DescribeFHIRExportJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe FHIR Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Datastore ID",
			"name": "DatastoreId",
			"type": "string",
			"default": "",
			"description": "The AWS generated ID for the Data Store from which files are being exported from for an export job.",
			"routing": {
				"send": {
					"property": "DatastoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe FHIR Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job ID",
			"name": "JobId",
			"type": "string",
			"default": "",
			"description": "The AWS generated ID for an export job.",
			"routing": {
				"send": {
					"property": "JobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe FHIR Export Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe FHIR Export Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=HealthLake.DescribeFHIRImportJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe FHIR Import Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "HealthLake.DescribeFHIRImportJob",
			"type": "options",
			"options": [
				{
					"name": "Health Lake Describe FHIR Import Job",
					"value": "HealthLake.DescribeFHIRImportJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe FHIR Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Datastore ID",
			"name": "DatastoreId",
			"type": "string",
			"default": "",
			"description": "The AWS-generated ID of the Data Store.",
			"routing": {
				"send": {
					"property": "DatastoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe FHIR Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job ID",
			"name": "JobId",
			"type": "string",
			"default": "",
			"description": "The AWS-generated job ID.",
			"routing": {
				"send": {
					"property": "JobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe FHIR Import Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe FHIR Import Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=HealthLake.ListFHIRDatastores",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Datastores"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Datastores"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Datastores"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "HealthLake.ListFHIRDatastores",
			"type": "options",
			"options": [
				{
					"name": "Health Lake List FHIR Datastores",
					"value": "HealthLake.ListFHIRDatastores"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Datastores"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "Filter",
			"type": "json",
			"default": "{\n  \"DatastoreStatus\": {},\n  \"CreatedBefore\": {},\n  \"CreatedAfter\": {}\n}",
			"description": "Lists all filters associated with a FHIR Data Store request.",
			"routing": {
				"send": {
					"property": "Filter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Datastores"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "Fetches the next page of Data Stores when results are paginated.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Datastores"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of Data Stores returned in a single page of a ListFHIRDatastoresRequest call.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Datastores"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Datastores"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=HealthLake.ListFHIRExportJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "HealthLake.ListFHIRExportJobs",
			"type": "options",
			"options": [
				{
					"name": "Health Lake List FHIR Export Jobs",
					"value": "HealthLake.ListFHIRExportJobs"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Export Jobs"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Datastore ID",
			"name": "DatastoreId",
			"type": "string",
			"default": "",
			"description": " This parameter limits the response to the export job with the specified Data Store ID. ",
			"routing": {
				"send": {
					"property": "DatastoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": " A pagination token used to identify the next page of results to return for a ListFHIRExportJobs query. ",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": " This parameter limits the number of results returned for a ListFHIRExportJobs to a maximum quantity specified by the user. ",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "Job Name",
			"name": "JobName",
			"type": "string",
			"default": "",
			"description": " This parameter limits the response to the export job with the specified job name. ",
			"routing": {
				"send": {
					"property": "JobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "Job Status",
			"name": "JobStatus",
			"type": "options",
			"default": "SUBMITTED",
			"description": " This parameter limits the response to the export jobs with the specified job status. ",
			"options": [
				{
					"name": "SUBMITTED",
					"value": "SUBMITTED"
				},
				{
					"name": "IN PROGRESS",
					"value": "IN_PROGRESS"
				},
				{
					"name": "COMPLETED WITH ERRORS",
					"value": "COMPLETED_WITH_ERRORS"
				},
				{
					"name": "COMPLETED",
					"value": "COMPLETED"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				}
			],
			"routing": {
				"send": {
					"property": "JobStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "Submitted Before",
			"name": "SubmittedBefore",
			"type": "string",
			"default": "",
			"description": " This parameter limits the response to FHIR export jobs submitted before a user specified date. ",
			"routing": {
				"send": {
					"property": "SubmittedBefore",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "Submitted After",
			"name": "SubmittedAfter",
			"type": "string",
			"default": "",
			"description": " This parameter limits the response to FHIR export jobs submitted after a user specified date. ",
			"routing": {
				"send": {
					"property": "SubmittedAfter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=HealthLake.ListFHIRImportJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "HealthLake.ListFHIRImportJobs",
			"type": "options",
			"options": [
				{
					"name": "Health Lake List FHIR Import Jobs",
					"value": "HealthLake.ListFHIRImportJobs"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Import Jobs"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Datastore ID",
			"name": "DatastoreId",
			"type": "string",
			"default": "",
			"description": " This parameter limits the response to the import job with the specified Data Store ID. ",
			"routing": {
				"send": {
					"property": "DatastoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": " A pagination token used to identify the next page of results to return for a ListFHIRImportJobs query. ",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": " This parameter limits the number of results returned for a ListFHIRImportJobs to a maximum quantity specified by the user. ",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "Job Name",
			"name": "JobName",
			"type": "string",
			"default": "",
			"description": " This parameter limits the response to the import job with the specified job name. ",
			"routing": {
				"send": {
					"property": "JobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "Job Status",
			"name": "JobStatus",
			"type": "options",
			"default": "SUBMITTED",
			"description": " This parameter limits the response to the import job with the specified job status. ",
			"options": [
				{
					"name": "SUBMITTED",
					"value": "SUBMITTED"
				},
				{
					"name": "IN PROGRESS",
					"value": "IN_PROGRESS"
				},
				{
					"name": "COMPLETED WITH ERRORS",
					"value": "COMPLETED_WITH_ERRORS"
				},
				{
					"name": "COMPLETED",
					"value": "COMPLETED"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				}
			],
			"routing": {
				"send": {
					"property": "JobStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "Submitted Before",
			"name": "SubmittedBefore",
			"type": "string",
			"default": "",
			"description": " This parameter limits the response to FHIR import jobs submitted before a user specified date. ",
			"routing": {
				"send": {
					"property": "SubmittedBefore",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "Submitted After",
			"name": "SubmittedAfter",
			"type": "string",
			"default": "",
			"description": " This parameter limits the response to FHIR import jobs submitted after a user specified date. ",
			"routing": {
				"send": {
					"property": "SubmittedAfter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List FHIR Import Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=HealthLake.ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "HealthLake.ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "Health Lake List Tags For Resource",
					"value": "HealthLake.ListTagsForResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": " The Amazon Resource Name(ARN) of the Data Store for which tags are being added. ",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=HealthLake.StartFHIRExportJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start FHIR Export Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "HealthLake.StartFHIRExportJob",
			"type": "options",
			"options": [
				{
					"name": "Health Lake Start FHIR Export Job",
					"value": "HealthLake.StartFHIRExportJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start FHIR Export Job"
					]
				}
			}
		},
		{
			"displayName": "Job Name",
			"name": "JobName",
			"type": "string",
			"default": "",
			"description": "The user generated name for an export job.",
			"routing": {
				"send": {
					"property": "JobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start FHIR Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Output Data Config",
			"name": "OutputDataConfig",
			"type": "json",
			"default": "{\n  \"S3Configuration\": {\n    \"S3Uri\": {},\n    \"KmsKeyId\": {}\n  }\n}",
			"description": "The output data configuration that was supplied when the export job was created.",
			"routing": {
				"send": {
					"property": "OutputDataConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start FHIR Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Datastore ID",
			"name": "DatastoreId",
			"type": "string",
			"default": "",
			"description": "The AWS generated ID for the Data Store from which files are being exported for an export job.",
			"routing": {
				"send": {
					"property": "DatastoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start FHIR Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data Access Role Arn",
			"name": "DataAccessRoleArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name used during the initiation of the job.",
			"routing": {
				"send": {
					"property": "DataAccessRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start FHIR Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "An optional user provided token used for ensuring idempotency.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start FHIR Export Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start FHIR Export Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=HealthLake.StartFHIRImportJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start FHIR Import Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "HealthLake.StartFHIRImportJob",
			"type": "options",
			"options": [
				{
					"name": "Health Lake Start FHIR Import Job",
					"value": "HealthLake.StartFHIRImportJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start FHIR Import Job"
					]
				}
			}
		},
		{
			"displayName": "Job Name",
			"name": "JobName",
			"type": "string",
			"default": "",
			"description": "The name of the FHIR Import job in the StartFHIRImport job request.",
			"routing": {
				"send": {
					"property": "JobName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start FHIR Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input Data Config",
			"name": "InputDataConfig",
			"type": "json",
			"default": "{}",
			"description": "The input properties of the FHIR Import job in the StartFHIRImport job request.",
			"routing": {
				"send": {
					"property": "InputDataConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start FHIR Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job Output Data Config",
			"name": "JobOutputDataConfig",
			"type": "json",
			"default": "{\n  \"S3Configuration\": {\n    \"S3Uri\": {},\n    \"KmsKeyId\": {}\n  }\n}",
			"description": "The output data configuration that was supplied when the export job was created.",
			"routing": {
				"send": {
					"property": "JobOutputDataConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start FHIR Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Datastore ID",
			"name": "DatastoreId",
			"type": "string",
			"default": "",
			"description": "The AWS-generated Data Store ID.",
			"routing": {
				"send": {
					"property": "DatastoreId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start FHIR Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Data Access Role Arn",
			"name": "DataAccessRoleArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) that gives Amazon HealthLake access permission.",
			"routing": {
				"send": {
					"property": "DataAccessRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start FHIR Import Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "Optional user provided token used for ensuring idempotency.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start FHIR Import Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start FHIR Import Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=HealthLake.TagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "HealthLake.TagResource",
			"type": "options",
			"options": [
				{
					"name": "Health Lake Tag Resource",
					"value": "HealthLake.TagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": " The Amazon Resource Name(ARN)that gives Amazon HealthLake access to the Data Store which tags are being added to. ",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": " The user specified key and value pair tags being added to a Data Store. ",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=HealthLake.UntagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "HealthLake.UntagResource",
			"type": "options",
			"options": [
				{
					"name": "Health Lake Untag Resource",
					"value": "HealthLake.UntagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": " \"The Amazon Resource Name(ARN) of the Data Store for which tags are being removed ",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Keys",
			"name": "TagKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": " The keys for the tags to be removed from the Healthlake Data Store. ",
			"routing": {
				"send": {
					"property": "TagKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
];
